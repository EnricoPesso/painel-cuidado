-- Schema inicial — as cinco tabelas do MVP (06-stack-tecnica.md).
--
-- Dois princípios governam este arquivo, ambos da Regra 4.5 do CLAUDE.md:
--
-- 1. A INVARIANTE MORA NO BANCO. Índice único, CHECK e chave estrangeira
--    sobrevivem ao programador que esquecer; um `if` no serviço, não.
--
-- 2. RLS HABILITADA E NENHUMA POLICY = NEGAÇÃO TOTAL. A chave anônima do
--    Supabase é pública por projeto e vai no bundle do navegador. A única coisa
--    entre a internet e estes dados é a RLS. Escrever as policies é entrega em
--    área de veredito binário (CLAUDE.md 4.6.3) e dispara o portão da Regra 4.3:
--    vai em PR próprio, com duas lentes adversariais. Até lá, ninguém lê nada.
--
-- NENHUMA CHAVE LITERAL NESTE ARQUIVO, nunca — `supabase/migrations/` é
-- versionado e agora o repositório é público.

-- ─────────────────────────────────────────────────────────────
-- Tipos
-- ─────────────────────────────────────────────────────────────
create type tipo_usuario   as enum ('filho', 'idoso');
create type status_vinculo as enum ('pendente', 'ativo', 'revogado');
create type nivel_permissao as enum ('total', 'parcial');
create type tipo_evento    as enum ('golpe_suspeito', 'dose_perdida');
create type severidade     as enum ('baixa', 'media', 'alta');
create type status_dose    as enum ('prevista', 'confirmada', 'perdida');

-- ─────────────────────────────────────────────────────────────
-- usuarios
--
-- DESVIO CONSCIENTE de 06-stack-tecnica.md, e a razão é a restrição central do
-- produto: a pessoa idosa NÃO INSTALA NADA e portanto NUNCA FAZ LOGIN. Ela não
-- pode ter linha em auth.users. O documento previa `id, nome, email, tipo`, o
-- que só descreve o filho.
--
-- Resolução: uma tabela só, como no documento, com a diferença expressa como
-- INVARIANTE NO BANCO em vez de convenção — filho tem conta de autenticação,
-- pessoa idosa tem telefone (que é como o webhook do WhatsApp a encontra).
-- ─────────────────────────────────────────────────────────────
create table usuarios (
  id         uuid primary key default gen_random_uuid(),
  tipo       tipo_usuario not null,
  nome       text not null check (length(btrim(nome)) between 1 and 120),
  auth_id    uuid unique references auth.users (id) on delete cascade,
  email      text,
  telefone   text,
  criado_em  timestamptz not null default now(),

  -- O filho autentica; a pessoa idosa nunca. Isto é a restrição central de
  -- design expressa como CHECK, não como disciplina de código.
  constraint usuarios_filho_autentica
    check (tipo <> 'filho' or (auth_id is not null and email is not null)),
  constraint usuarios_idoso_nao_autentica
    check (tipo <> 'idoso' or (auth_id is null and telefone is not null)),

  -- Telefone em E.164. O webhook resolve a pessoa por este campo, então o
  -- formato é invariante, não preferência.
  constraint usuarios_telefone_e164
    check (telefone is null or telefone ~ '^\+[1-9][0-9]{7,14}$')
);

create unique index usuarios_email_unico    on usuarios (lower(email))    where email    is not null;
create unique index usuarios_telefone_unico on usuarios (telefone)        where telefone is not null;

-- ─────────────────────────────────────────────────────────────
-- vinculos — quem enxerga quem.
-- `nivel_permissao` existe desde a PRIMEIRA migração mesmo com a UI do MVP
-- tendo um nível só: acesso não é tudo-ou-nada, e refatorar isso depois mexe
-- em toda consulta (invariante 7 do CLAUDE.md).
-- ─────────────────────────────────────────────────────────────
create table vinculos (
  id              uuid primary key default gen_random_uuid(),
  filho_id        uuid not null references usuarios (id) on delete cascade,
  idoso_id        uuid not null references usuarios (id) on delete cascade,
  nivel_permissao nivel_permissao not null default 'parcial',
  status          status_vinculo  not null default 'pendente',
  criado_em       timestamptz not null default now(),

  constraint vinculos_sem_auto_vinculo check (filho_id <> idoso_id)
);

-- Um vínculo por par. Sem isto, criar o mesmo vínculo duas vezes em corrida
-- produz dois registros com permissões diferentes.
create unique index vinculos_par_unico on vinculos (filho_id, idoso_id);
create index vinculos_por_idoso on vinculos (idoso_id) where status = 'ativo';

-- ─────────────────────────────────────────────────────────────
-- eventos — A ESPINHA.
-- Golpe detectado, dose perdida e qualquer sinal futuro entram AQUI, com o que
-- varia em `payload`. É isto que permite dinheiro e saúde no mesmo painel sem
-- duplicar código — o argumento técnico que sustenta a tese do produto.
-- Criar tabela paralela para um tipo novo de sinal é abandonar a tese
-- (invariante 8 do CLAUDE.md).
-- ─────────────────────────────────────────────────────────────
create table eventos (
  id         uuid primary key default gen_random_uuid(),
  idoso_id   uuid not null references usuarios (id) on delete cascade,
  tipo       tipo_evento not null,
  severidade severidade  not null,
  payload    jsonb not null default '{}'::jsonb,
  lido_em    timestamptz,
  criado_em  timestamptz not null default now()
);

-- O painel lê a linha do tempo de um idoso, do mais recente para o mais antigo.
create index eventos_timeline on eventos (idoso_id, criado_em desc);
create index eventos_nao_lidos on eventos (idoso_id) where lido_em is null;

-- ─────────────────────────────────────────────────────────────
-- medicacoes / doses
-- ─────────────────────────────────────────────────────────────
create table medicacoes (
  id        uuid primary key default gen_random_uuid(),
  idoso_id  uuid not null references usuarios (id) on delete cascade,
  nome      text not null check (length(btrim(nome)) between 1 and 120),
  horarios  time[] not null check (cardinality(horarios) between 1 and 12),
  ativo     boolean not null default true,
  criado_em timestamptz not null default now()
);

create index medicacoes_por_idoso on medicacoes (idoso_id) where ativo;

create table doses (
  id            uuid primary key default gen_random_uuid(),
  medicacao_id  uuid not null references medicacoes (id) on delete cascade,
  previsto_para timestamptz not null,
  confirmado_em timestamptz,
  status        status_dose not null default 'prevista',

  -- Uma dose por horário previsto. Sem isto, dois disparos do cron concorrentes
  -- criam duas linhas para a mesma dose e a regra de "N doses perdidas" mente.
  constraint doses_slot_unico unique (medicacao_id, previsto_para),

  -- Dose confirmada tem carimbo; dose não confirmada não tem. Estados
  -- incoerentes não existem no banco.
  constraint doses_confirmacao_coerente
    check ((status = 'confirmada') = (confirmado_em is not null))
);

create index doses_pendentes on doses (previsto_para) where status = 'prevista';

-- ─────────────────────────────────────────────────────────────
-- RLS: habilitada em tudo, SEM NENHUMA POLICY.
-- Em Postgres, RLS habilitada sem policy nega todo acesso a quem não é owner.
-- É o default seguro enquanto a autorização (área 4.6.3) não passa pelo portão
-- da Regra 4.3.
-- ─────────────────────────────────────────────────────────────
alter table usuarios   enable row level security;
alter table vinculos   enable row level security;
alter table eventos    enable row level security;
alter table medicacoes enable row level security;
alter table doses      enable row level security;

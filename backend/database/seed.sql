-- =========================================================
-- baldUp — dados de exemplo (seed) para a apresentação
-- Rode com: npm run db:seed (dentro de /backend)
-- ou no Workbench: abra este arquivo e execute (⚡)
--
-- Pode rodar quantas vezes quiser: ele apaga só os usuários de
-- exemplo (e-mail @baldup.seed) e tudo deles, e cria de novo.
-- Seus usuários de verdade não são apagados.
--
-- Login de qualquer careca de exemplo: <apelido>@baldup.seed / careca123
-- ex.: lustroso@baldup.seed (o mais brilhante do ranking)
--      lisandro@baldup.seed (admin, para mostrar o painel)
-- Arquivo gerado; fotos ficam em frontend/public/seed/
-- =========================================================
USE baldup;
SET NAMES utf8mb4;
SET @old_safe = @@SQL_SAFE_UPDATES;
SET SQL_SAFE_UPDATES = 0; -- o Workbench bloqueia DELETE sem chave; volta ao normal no fim

-- Limpa a seed anterior (o ON DELETE CASCADE leva posts, grupos, chats etc.)
DELETE FROM users WHERE email LIKE '%@baldup.seed';

-- ---------- Usuários (senha: careca123) ----------
INSERT INTO users (name, email, password_hash, role, avatar_url, bio, bald_since, shine_level, shave_preference, created_at) VALUES
  ('Seu Lustroso Brilhantino', 'lustroso@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/lustroso.svg', 'Careca desde 1998. Já fui confundido com farol três vezes. Navalha todo dia, protetor solar FPS 90.', '1998-03-14', 10, 'navalha', NOW() - INTERVAL 43200 MINUTE),
  ('Dona Calvina Reluz', 'calvina@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/calvina.svg', 'Raspei por escolha e nunca mais voltei. Cabelo é coisa do passado, brilho é pra sempre ✨', '2015-07-02', 9, 'gillete', NOW() - INTERVAL 41760 MINUTE),
  ('Reginaldo "Bola 8" Polido', 'bola8@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/bola8.svg', 'Sinuqueiro nas horas vagas. Não, você não pode encaçapar minha cabeça.', '2009-11-20', 8, 'maquininha', NOW() - INTERVAL 40320 MINUTE),
  ('Cleiton Testa-de-Espelho', 'espelho@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/espelho.svg', 'Dá pra conferir o dente na minha testa. Serviço gratuito.', '2012-01-09', 9, 'navalha', NOW() - INTERVAL 38880 MINUTE),
  ('Marquinhos Zero-Um', 'zeroum@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/zeroum.svg', 'Maquininha no pente zero, barba no pente um. Equilíbrio é tudo.', '2018-05-30', 6, 'maquininha', NOW() - INTERVAL 37440 MINUTE),
  ('Tio Valdemar do Churrasco', 'valdemar@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/valdemar.svg', 'Responsável pela picanha e pelo reflexo na grelha. Ainda tenho uma franjinha lateral, me deixem.', '2003-12-25', 7, 'gillete', NOW() - INTERVAL 36000 MINUTE),
  ('Jéssica Lâmina', 'jessica@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/jessica.svg', 'Navalheira profissional. Raspar a cabeça é minha meditação.', '2020-02-14', 8, 'navalha', NOW() - INTERVAL 34560 MINUTE),
  ('Professor Calvício Entradas', 'calvicio@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/calvicio.svg', 'As entradas viraram saídas. Em processo de aceitação, um dia de cada vez.', '2025-08-01', 3, 'maquininha', NOW() - INTERVAL 33120 MINUTE),
  ('Bruno Reflexo Solar', 'reflexo@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/reflexo.svg', 'Já ganhei de painel solar em geração de energia. Praia é meu habitat.', '2011-06-21', 8, 'gillete', NOW() - INTERVAL 31680 MINUTE),
  ('Ronaldo Sem-Pente', 'sempente@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/sempente.svg', 'Vendi meu pente, meu secador e meu gel. Fiquei rico.', '2016-10-10', 6, 'maquininha', NOW() - INTERVAL 30240 MINUTE),
  ('Kátia Cúpula', 'katia@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/katia.svg', 'Cúpula de catedral, brilho de vitral. Alopecia nunca me parou.', '2014-04-04', 7, 'navalha', NOW() - INTERVAL 28800 MINUTE),
  ('Juvenal Vento-na-Nuca', 'juvenal@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'user', '/seed/avatars/juvenal.svg', 'Recém-careca. Ainda sinto frio onde antes tinha cabelo. Dicas de touca aceitas.', '2026-09-15', 4, 'gillete', NOW() - INTERVAL 27360 MINUTE),
  ('Moderador Lisandro Liso', 'lisandro@baldup.seed', '$2a$10$/0V4vmrrBZ6..jQ1fsYlo.Ta3BiHs.dzGrIWGrVAF5PXWE53QxIya', 'admin', '/seed/avatars/lisandro.svg', 'Moderador oficial do baldUp. Mantenho a ordem e a cabeça polida.', '2007-08-08', 9, 'navalha', NOW() - INTERVAL 25920 MINUTE);

SET @lustroso = (SELECT id FROM users WHERE email = 'lustroso@baldup.seed');
SET @calvina = (SELECT id FROM users WHERE email = 'calvina@baldup.seed');
SET @bola8 = (SELECT id FROM users WHERE email = 'bola8@baldup.seed');
SET @espelho = (SELECT id FROM users WHERE email = 'espelho@baldup.seed');
SET @zeroum = (SELECT id FROM users WHERE email = 'zeroum@baldup.seed');
SET @valdemar = (SELECT id FROM users WHERE email = 'valdemar@baldup.seed');
SET @jessica = (SELECT id FROM users WHERE email = 'jessica@baldup.seed');
SET @calvicio = (SELECT id FROM users WHERE email = 'calvicio@baldup.seed');
SET @reflexo = (SELECT id FROM users WHERE email = 'reflexo@baldup.seed');
SET @sempente = (SELECT id FROM users WHERE email = 'sempente@baldup.seed');
SET @katia = (SELECT id FROM users WHERE email = 'katia@baldup.seed');
SET @juvenal = (SELECT id FROM users WHERE email = 'juvenal@baldup.seed');
SET @lisandro = (SELECT id FROM users WHERE email = 'lisandro@baldup.seed');

-- ---------- Quem segue quem ----------
INSERT IGNORE INTO follows (follower_id, following_id, created_at) VALUES
  (@lustroso, @jessica, NOW() - INTERVAL 15128 MINUTE),
  (@lustroso, @calvicio, NOW() - INTERVAL 1533 MINUTE),
  (@lustroso, @reflexo, NOW() - INTERVAL 8396 MINUTE),
  (@lustroso, @lisandro, NOW() - INTERVAL 7502 MINUTE),
  (@calvina, @lustroso, NOW() - INTERVAL 26024 MINUTE),
  (@calvina, @valdemar, NOW() - INTERVAL 24357 MINUTE),
  (@calvina, @jessica, NOW() - INTERVAL 22184 MINUTE),
  (@calvina, @sempente, NOW() - INTERVAL 9826 MINUTE),
  (@calvina, @juvenal, NOW() - INTERVAL 7868 MINUTE),
  (@bola8, @calvina, NOW() - INTERVAL 14999 MINUTE),
  (@bola8, @espelho, NOW() - INTERVAL 16746 MINUTE),
  (@bola8, @zeroum, NOW() - INTERVAL 18882 MINUTE),
  (@bola8, @reflexo, NOW() - INTERVAL 24195 MINUTE),
  (@bola8, @sempente, NOW() - INTERVAL 26553 MINUTE),
  (@bola8, @katia, NOW() - INTERVAL 24498 MINUTE),
  (@bola8, @lisandro, NOW() - INTERVAL 14195 MINUTE),
  (@espelho, @lustroso, NOW() - INTERVAL 4558 MINUTE),
  (@espelho, @bola8, NOW() - INTERVAL 9494 MINUTE),
  (@espelho, @jessica, NOW() - INTERVAL 23359 MINUTE),
  (@espelho, @sempente, NOW() - INTERVAL 7879 MINUTE),
  (@espelho, @katia, NOW() - INTERVAL 26042 MINUTE),
  (@espelho, @lisandro, NOW() - INTERVAL 23568 MINUTE),
  (@zeroum, @lustroso, NOW() - INTERVAL 12275 MINUTE),
  (@zeroum, @calvina, NOW() - INTERVAL 867 MINUTE),
  (@zeroum, @bola8, NOW() - INTERVAL 10364 MINUTE),
  (@zeroum, @calvicio, NOW() - INTERVAL 10342 MINUTE),
  (@zeroum, @sempente, NOW() - INTERVAL 770 MINUTE),
  (@valdemar, @lustroso, NOW() - INTERVAL 19765 MINUTE),
  (@valdemar, @calvina, NOW() - INTERVAL 22122 MINUTE),
  (@valdemar, @jessica, NOW() - INTERVAL 446 MINUTE),
  (@valdemar, @reflexo, NOW() - INTERVAL 8452 MINUTE),
  (@valdemar, @lisandro, NOW() - INTERVAL 27577 MINUTE),
  (@jessica, @lustroso, NOW() - INTERVAL 17266 MINUTE),
  (@jessica, @calvina, NOW() - INTERVAL 2884 MINUTE),
  (@jessica, @espelho, NOW() - INTERVAL 13516 MINUTE),
  (@jessica, @reflexo, NOW() - INTERVAL 3808 MINUTE),
  (@jessica, @katia, NOW() - INTERVAL 26167 MINUTE),
  (@calvicio, @lustroso, NOW() - INTERVAL 2072 MINUTE),
  (@calvicio, @calvina, NOW() - INTERVAL 15627 MINUTE),
  (@calvicio, @bola8, NOW() - INTERVAL 27496 MINUTE),
  (@calvicio, @espelho, NOW() - INTERVAL 27441 MINUTE),
  (@calvicio, @sempente, NOW() - INTERVAL 14986 MINUTE),
  (@calvicio, @katia, NOW() - INTERVAL 6440 MINUTE),
  (@calvicio, @juvenal, NOW() - INTERVAL 9674 MINUTE),
  (@reflexo, @calvina, NOW() - INTERVAL 20338 MINUTE),
  (@reflexo, @bola8, NOW() - INTERVAL 20491 MINUTE),
  (@reflexo, @zeroum, NOW() - INTERVAL 1967 MINUTE),
  (@reflexo, @valdemar, NOW() - INTERVAL 22224 MINUTE),
  (@reflexo, @juvenal, NOW() - INTERVAL 1037 MINUTE),
  (@reflexo, @lisandro, NOW() - INTERVAL 5319 MINUTE),
  (@sempente, @lustroso, NOW() - INTERVAL 7068 MINUTE),
  (@sempente, @bola8, NOW() - INTERVAL 1739 MINUTE),
  (@sempente, @espelho, NOW() - INTERVAL 9973 MINUTE),
  (@sempente, @zeroum, NOW() - INTERVAL 23681 MINUTE),
  (@sempente, @valdemar, NOW() - INTERVAL 25289 MINUTE),
  (@sempente, @jessica, NOW() - INTERVAL 20338 MINUTE),
  (@sempente, @calvicio, NOW() - INTERVAL 22549 MINUTE),
  (@sempente, @reflexo, NOW() - INTERVAL 11038 MINUTE),
  (@katia, @lustroso, NOW() - INTERVAL 19446 MINUTE),
  (@katia, @calvina, NOW() - INTERVAL 9109 MINUTE),
  (@katia, @espelho, NOW() - INTERVAL 26466 MINUTE),
  (@katia, @valdemar, NOW() - INTERVAL 2219 MINUTE),
  (@juvenal, @calvina, NOW() - INTERVAL 11472 MINUTE),
  (@juvenal, @bola8, NOW() - INTERVAL 1176 MINUTE),
  (@juvenal, @valdemar, NOW() - INTERVAL 24402 MINUTE),
  (@juvenal, @reflexo, NOW() - INTERVAL 23747 MINUTE),
  (@juvenal, @katia, NOW() - INTERVAL 4808 MINUTE),
  (@juvenal, @lisandro, NOW() - INTERVAL 647 MINUTE),
  (@lisandro, @lustroso, NOW() - INTERVAL 20439 MINUTE),
  (@lisandro, @calvina, NOW() - INTERVAL 4822 MINUTE),
  (@lisandro, @espelho, NOW() - INTERVAL 5146 MINUTE),
  (@lisandro, @zeroum, NOW() - INTERVAL 4316 MINUTE),
  (@lisandro, @reflexo, NOW() - INTERVAL 19909 MINUTE),
  (@lisandro, @katia, NOW() - INTERVAL 23885 MINUTE);

-- ---------- Grupos ----------
INSERT INTO `groups` (name, description, cover_url, owner_id, is_private, created_at) VALUES ('Clube da Gillete', 'Para quem não abre mão da lâmina de 5 camadas. Dicas de espuma, pós-barba e como não se cortar atrás da orelha.', NULL, @calvina, FALSE, NOW() - INTERVAL 36000 MINUTE);
SET @g_gillete = LAST_INSERT_ID();
INSERT INTO group_members (group_id, user_id, role, joined_at) VALUES
  (@g_gillete, @calvina, 'owner', NOW() - INTERVAL 15583 MINUTE),
  (@g_gillete, @valdemar, 'member', NOW() - INTERVAL 1613 MINUTE),
  (@g_gillete, @reflexo, 'member', NOW() - INTERVAL 2995 MINUTE),
  (@g_gillete, @juvenal, 'member', NOW() - INTERVAL 2713 MINUTE),
  (@g_gillete, @lustroso, 'member', NOW() - INTERVAL 13667 MINUTE);
INSERT INTO `groups` (name, description, cover_url, owner_id, is_private, created_at) VALUES ('Maquininha Zero F.C.', 'Pente zero é estilo de vida. Discussões sobre lâminas, óleos e o barulhinho relaxante da máquina.', NULL, @bola8, FALSE, NOW() - INTERVAL 36000 MINUTE);
SET @g_maquininha = LAST_INSERT_ID();
INSERT INTO group_members (group_id, user_id, role, joined_at) VALUES
  (@g_maquininha, @bola8, 'owner', NOW() - INTERVAL 19410 MINUTE),
  (@g_maquininha, @zeroum, 'member', NOW() - INTERVAL 7607 MINUTE),
  (@g_maquininha, @sempente, 'member', NOW() - INTERVAL 27227 MINUTE),
  (@g_maquininha, @calvicio, 'member', NOW() - INTERVAL 25240 MINUTE),
  (@g_maquininha, @espelho, 'member', NOW() - INTERVAL 14915 MINUTE);
INSERT INTO `groups` (name, description, cover_url, owner_id, is_private, created_at) VALUES ('Navalheiros Anônimos', 'Navalha, toalha quente e paciência. Aqui a cabeça é tratada como obra de arte.', NULL, @lustroso, FALSE, NOW() - INTERVAL 36000 MINUTE);
SET @g_navalha = LAST_INSERT_ID();
INSERT INTO group_members (group_id, user_id, role, joined_at) VALUES
  (@g_navalha, @lustroso, 'owner', NOW() - INTERVAL 4682 MINUTE),
  (@g_navalha, @jessica, 'member', NOW() - INTERVAL 11058 MINUTE),
  (@g_navalha, @espelho, 'member', NOW() - INTERVAL 15949 MINUTE),
  (@g_navalha, @katia, 'member', NOW() - INTERVAL 26381 MINUTE),
  (@g_navalha, @lisandro, 'member', NOW() - INTERVAL 7076 MINUTE);
INSERT INTO `groups` (name, description, cover_url, owner_id, is_private, created_at) VALUES ('Protetor Solar é Vida', 'Grupo de utilidade pública. Lembrete diário: passa o protetor, careca!', NULL, @reflexo, FALSE, NOW() - INTERVAL 36000 MINUTE);
SET @g_protetor = LAST_INSERT_ID();
INSERT INTO group_members (group_id, user_id, role, joined_at) VALUES
  (@g_protetor, @reflexo, 'owner', NOW() - INTERVAL 23602 MINUTE),
  (@g_protetor, @calvina, 'member', NOW() - INTERVAL 30899 MINUTE),
  (@g_protetor, @katia, 'member', NOW() - INTERVAL 16692 MINUTE),
  (@g_protetor, @juvenal, 'member', NOW() - INTERVAL 31821 MINUTE),
  (@g_protetor, @valdemar, 'member', NOW() - INTERVAL 5753 MINUTE),
  (@g_protetor, @jessica, 'member', NOW() - INTERVAL 25599 MINUTE),
  (@g_protetor, @bola8, 'member', NOW() - INTERVAL 5001 MINUTE);
INSERT INTO `groups` (name, description, cover_url, owner_id, is_private, created_at) VALUES ('Recém-Carecas: Aceitação', 'Grupo de apoio para quem acabou de entrar pro time. Sem julgamentos, só brilho.', NULL, @katia, TRUE, NOW() - INTERVAL 36000 MINUTE);
SET @g_recem = LAST_INSERT_ID();
INSERT INTO group_members (group_id, user_id, role, joined_at) VALUES
  (@g_recem, @katia, 'owner', NOW() - INTERVAL 35055 MINUTE),
  (@g_recem, @calvicio, 'member', NOW() - INTERVAL 19530 MINUTE),
  (@g_recem, @juvenal, 'member', NOW() - INTERVAL 27101 MINUTE),
  (@g_recem, @sempente, 'member', NOW() - INTERVAL 11963 MINUTE),
  (@g_recem, @calvina, 'member', NOW() - INTERVAL 21505 MINUTE);

-- ---------- Posts ----------
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@lustroso, NULL, 'Bom dia, carecas! Hoje acordei tão brilhante que o despertador desligou sozinho com medo. ☀️', NULL, NOW() - INTERVAL 25 MINUTE, NOW() - INTERVAL 25 MINUTE);
SET @p1 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@reflexo, NULL, 'Fui na praia e três barcos usaram minha cabeça como farol. De nada, marinha.', '/seed/posts/praia.svg', NOW() - INTERVAL 180 MINUTE, NOW() - INTERVAL 180 MINUTE);
SET @p2 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@calvicio, NULL, 'Dia 87 de careca. Hoje o vento bateu na nuca e eu não chorei. Progresso. 💪', NULL, NOW() - INTERVAL 360 MINUTE, NOW() - INTERVAL 360 MINUTE);
SET @p3 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@calvina, NULL, 'Lembrete: cabelo é opcional, autoestima é obrigatória. Brilhem, meus amores ✨', NULL, NOW() - INTERVAL 540 MINUTE, NOW() - INTERVAL 540 MINUTE);
SET @p4 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@espelho, NULL, 'Fui tirar foto 3x4 e o fotógrafo pediu pra eu desligar o flash. Eu não tava de flash.', '/seed/posts/ofuscou.svg', NOW() - INTERVAL 840 MINUTE, NOW() - INTERVAL 840 MINUTE);
SET @p5 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@valdemar, NULL, 'Churrasco de domingo confirmado. Regra da casa: quem tiver cabelo paga a carne.', '/seed/posts/churrasco.svg', NOW() - INTERVAL 1320 MINUTE, NOW() - INTERVAL 1320 MINUTE);
SET @p6 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@zeroum, NULL, 'Pergunta séria: vocês passam a maquininha a favor ou contra o crescimento? Briguei com meu primo por isso.', NULL, NOW() - INTERVAL 1620 MINUTE, NOW() - INTERVAL 1620 MINUTE);
SET @p7 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@jessica, NULL, 'Toalha quente, navalha afiada, playlist de jazz. Isso não é raspar a cabeça, é um ritual. 🧘', NULL, NOW() - INTERVAL 1920 MINUTE, NOW() - INTERVAL 1920 MINUTE);
SET @p8 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@juvenal, NULL, 'Gente, é normal a touca escorregar? Minha cabeça é lisa demais e a touca não para. Socorro.', NULL, NOW() - INTERVAL 2340 MINUTE, NOW() - INTERVAL 2340 MINUTE);
SET @p9 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@bola8, NULL, 'Hoje no bar alguém passou giz na minha cabeça. Joguei a melhor partida da vida. 🎱', NULL, NOW() - INTERVAL 3000 MINUTE, NOW() - INTERVAL 3000 MINUTE);
SET @p10 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@sempente, NULL, 'Economia do ano: R$ 0 em shampoo, R$ 0 em gel, R$ 0 em barbeiro. Vou viajar pra Europa.', NULL, NOW() - INTERVAL 3480 MINUTE, NOW() - INTERVAL 3480 MINUTE);
SET @p11 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@katia, NULL, 'Antes eu gastava 40 minutos arrumando o cabelo. Hoje gasto 40 segundos passando hidratante. Liberdade.', '/seed/posts/antes-depois.svg', NOW() - INTERVAL 4320 MINUTE, NOW() - INTERVAL 4320 MINUTE);
SET @p12 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@lustroso, NULL, 'Meu kit de manutenção. Sim, o protetor é FPS 90. Não, não é exagero.', '/seed/posts/kit.svg', NOW() - INTERVAL 4740 MINUTE, NOW() - INTERVAL 4740 MINUTE);
SET @p13 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@lisandro, NULL, '📢 Lembrete da moderação: aqui é proibido piada com "cabelo" sem o devido respeito. Brincadeira, pode tudo, só não ofende ninguém. 😄', NULL, NOW() - INTERVAL 5760 MINUTE, NOW() - INTERVAL 5760 MINUTE);
SET @p14 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@reflexo, NULL, 'Minha esposa usa minha cabeça pra se maquiar quando o espelho tá ocupado. Casamento é parceria.', NULL, NOW() - INTERVAL 6300 MINUTE, NOW() - INTERVAL 6300 MINUTE);
SET @p15 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@calvicio, NULL, 'Meus alunos me deram um boné de presente. Não sei se foi carinho ou indireta.', NULL, NOW() - INTERVAL 7320 MINUTE, NOW() - INTERVAL 7320 MINUTE);
SET @p16 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@espelho, NULL, 'Uma criança no mercado perguntou se podia passar a mão pra dar sorte. Agora cobro R$ 2.', NULL, NOW() - INTERVAL 8400 MINUTE, NOW() - INTERVAL 8400 MINUTE);
SET @p17 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@calvina, NULL, 'Choveu e eu fui a única pessoa do ponto de ônibus que não se preocupou com o cabelo. Vitória silenciosa.', NULL, NOW() - INTERVAL 8880 MINUTE, NOW() - INTERVAL 8880 MINUTE);
SET @p18 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@valdemar, NULL, 'A franjinha lateral resiste. Ela sabe que eu sei que ela sabe. Um dia a gente conversa.', NULL, NOW() - INTERVAL 10080 MINUTE, NOW() - INTERVAL 10080 MINUTE);
SET @p19 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@jessica, NULL, 'Corte de navalha às 6h da manhã antes do trabalho. Quem acorda cedo brilha mais.', NULL, NOW() - INTERVAL 11820 MINUTE, NOW() - INTERVAL 11820 MINUTE);
SET @p20 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@calvina, @g_gillete, 'Dica do dia: espuma de barbear sabor (cheiro) menta deixa a cabeça geladinha. Aprovado.', NULL, NOW() - INTERVAL 300 MINUTE, NOW() - INTERVAL 300 MINUTE);
SET @p21 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@juvenal, @g_gillete, 'Primeira vez com gillete na cabeça. Só me cortei 2 vezes. Isso é bom, né?', NULL, NOW() - INTERVAL 3240 MINUTE, NOW() - INTERVAL 3240 MINUTE);
SET @p22 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@bola8, @g_maquininha, 'Lâmina nova chegou! Quem quiser testar, traz a cabeça.', NULL, NOW() - INTERVAL 660 MINUTE, NOW() - INTERVAL 660 MINUTE);
SET @p23 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@zeroum, @g_maquininha, 'Votação: óleo na lâmina antes ou depois? Responde nos comentários.', NULL, NOW() - INTERVAL 4440 MINUTE, NOW() - INTERVAL 4440 MINUTE);
SET @p24 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@lustroso, @g_navalha, 'Toalha quente por 3 minutos antes da navalha. Confiem no processo, jovens.', NULL, NOW() - INTERVAL 1500 MINUTE, NOW() - INTERVAL 1500 MINUTE);
SET @p25 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@reflexo, @g_protetor, 'Índice UV hoje: 11. Passou protetor? Passou de novo? Então passa mais uma vez. ☀️🧴', NULL, NOW() - INTERVAL 120 MINUTE, NOW() - INTERVAL 120 MINUTE);
SET @p26 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@katia, @g_recem, 'Lembrem: ficar careca não é perder algo, é ganhar brilho. Contem aqui como estão se sentindo essa semana. 💛', NULL, NOW() - INTERVAL 2640 MINUTE, NOW() - INTERVAL 2640 MINUTE);
SET @p27 = LAST_INSERT_ID();
INSERT INTO posts (user_id, group_id, content, image_url, created_at, updated_at) VALUES (@calvicio, @g_recem, 'Essa semana consegui sair de casa sem boné. Pequenas vitórias.', NULL, NOW() - INTERVAL 240 MINUTE, NOW() - INTERVAL 240 MINUTE);
SET @p28 = LAST_INSERT_ID();

-- ---------- Curtidas ----------
INSERT IGNORE INTO post_likes (post_id, user_id, created_at) VALUES
  (@p1, @bola8, NOW() - INTERVAL 8 MINUTE),
  (@p1, @espelho, NOW() - INTERVAL 14 MINUTE),
  (@p1, @zeroum, NOW() - INTERVAL 3 MINUTE),
  (@p1, @jessica, NOW() - INTERVAL 16 MINUTE),
  (@p1, @calvicio, NOW() - INTERVAL 24 MINUTE),
  (@p1, @sempente, NOW() - INTERVAL 24 MINUTE),
  (@p1, @katia, NOW() - INTERVAL 7 MINUTE),
  (@p1, @juvenal, NOW() - INTERVAL 14 MINUTE),
  (@p1, @lisandro, NOW() - INTERVAL 15 MINUTE),
  (@p2, @bola8, NOW() - INTERVAL 45 MINUTE),
  (@p2, @espelho, NOW() - INTERVAL 59 MINUTE),
  (@p2, @zeroum, NOW() - INTERVAL 74 MINUTE),
  (@p2, @valdemar, NOW() - INTERVAL 163 MINUTE),
  (@p2, @jessica, NOW() - INTERVAL 33 MINUTE),
  (@p2, @calvicio, NOW() - INTERVAL 46 MINUTE),
  (@p2, @sempente, NOW() - INTERVAL 113 MINUTE),
  (@p2, @katia, NOW() - INTERVAL 171 MINUTE),
  (@p3, @bola8, NOW() - INTERVAL 163 MINUTE),
  (@p3, @jessica, NOW() - INTERVAL 319 MINUTE),
  (@p3, @reflexo, NOW() - INTERVAL 139 MINUTE),
  (@p3, @katia, NOW() - INTERVAL 5 MINUTE),
  (@p3, @lisandro, NOW() - INTERVAL 150 MINUTE),
  (@p4, @lustroso, NOW() - INTERVAL 215 MINUTE),
  (@p4, @bola8, NOW() - INTERVAL 64 MINUTE),
  (@p4, @espelho, NOW() - INTERVAL 160 MINUTE),
  (@p4, @zeroum, NOW() - INTERVAL 450 MINUTE),
  (@p4, @jessica, NOW() - INTERVAL 181 MINUTE),
  (@p4, @reflexo, NOW() - INTERVAL 431 MINUTE),
  (@p4, @sempente, NOW() - INTERVAL 308 MINUTE),
  (@p4, @katia, NOW() - INTERVAL 157 MINUTE),
  (@p4, @juvenal, NOW() - INTERVAL 375 MINUTE),
  (@p4, @lisandro, NOW() - INTERVAL 192 MINUTE),
  (@p5, @lustroso, NOW() - INTERVAL 365 MINUTE),
  (@p5, @calvina, NOW() - INTERVAL 80 MINUTE),
  (@p5, @bola8, NOW() - INTERVAL 785 MINUTE),
  (@p5, @zeroum, NOW() - INTERVAL 633 MINUTE),
  (@p5, @valdemar, NOW() - INTERVAL 635 MINUTE),
  (@p5, @jessica, NOW() - INTERVAL 742 MINUTE),
  (@p5, @calvicio, NOW() - INTERVAL 231 MINUTE),
  (@p5, @reflexo, NOW() - INTERVAL 779 MINUTE),
  (@p5, @sempente, NOW() - INTERVAL 167 MINUTE),
  (@p5, @katia, NOW() - INTERVAL 646 MINUTE),
  (@p6, @lustroso, NOW() - INTERVAL 747 MINUTE),
  (@p6, @calvicio, NOW() - INTERVAL 1249 MINUTE),
  (@p6, @reflexo, NOW() - INTERVAL 1123 MINUTE),
  (@p6, @sempente, NOW() - INTERVAL 813 MINUTE),
  (@p6, @katia, NOW() - INTERVAL 337 MINUTE),
  (@p6, @juvenal, NOW() - INTERVAL 186 MINUTE),
  (@p7, @valdemar, NOW() - INTERVAL 595 MINUTE),
  (@p7, @jessica, NOW() - INTERVAL 447 MINUTE),
  (@p7, @calvicio, NOW() - INTERVAL 161 MINUTE),
  (@p7, @lisandro, NOW() - INTERVAL 298 MINUTE),
  (@p8, @calvina, NOW() - INTERVAL 242 MINUTE),
  (@p8, @bola8, NOW() - INTERVAL 878 MINUTE),
  (@p8, @espelho, NOW() - INTERVAL 1521 MINUTE),
  (@p8, @zeroum, NOW() - INTERVAL 1742 MINUTE),
  (@p8, @valdemar, NOW() - INTERVAL 1836 MINUTE),
  (@p8, @calvicio, NOW() - INTERVAL 63 MINUTE),
  (@p8, @reflexo, NOW() - INTERVAL 54 MINUTE),
  (@p8, @sempente, NOW() - INTERVAL 606 MINUTE),
  (@p9, @calvina, NOW() - INTERVAL 1062 MINUTE),
  (@p9, @valdemar, NOW() - INTERVAL 1779 MINUTE),
  (@p9, @reflexo, NOW() - INTERVAL 2042 MINUTE),
  (@p9, @lisandro, NOW() - INTERVAL 389 MINUTE),
  (@p10, @calvina, NOW() - INTERVAL 208 MINUTE),
  (@p10, @espelho, NOW() - INTERVAL 10 MINUTE),
  (@p10, @zeroum, NOW() - INTERVAL 2606 MINUTE),
  (@p10, @jessica, NOW() - INTERVAL 65 MINUTE),
  (@p10, @calvicio, NOW() - INTERVAL 212 MINUTE),
  (@p10, @reflexo, NOW() - INTERVAL 2188 MINUTE),
  (@p10, @juvenal, NOW() - INTERVAL 2746 MINUTE),
  (@p10, @lisandro, NOW() - INTERVAL 2282 MINUTE),
  (@p11, @bola8, NOW() - INTERVAL 1005 MINUTE),
  (@p11, @espelho, NOW() - INTERVAL 614 MINUTE),
  (@p11, @valdemar, NOW() - INTERVAL 2784 MINUTE),
  (@p12, @lustroso, NOW() - INTERVAL 4180 MINUTE),
  (@p12, @espelho, NOW() - INTERVAL 2393 MINUTE),
  (@p12, @zeroum, NOW() - INTERVAL 3567 MINUTE),
  (@p12, @jessica, NOW() - INTERVAL 2225 MINUTE),
  (@p12, @calvicio, NOW() - INTERVAL 3080 MINUTE),
  (@p12, @reflexo, NOW() - INTERVAL 2723 MINUTE),
  (@p12, @sempente, NOW() - INTERVAL 1284 MINUTE),
  (@p12, @juvenal, NOW() - INTERVAL 598 MINUTE),
  (@p12, @lisandro, NOW() - INTERVAL 3778 MINUTE),
  (@p13, @calvina, NOW() - INTERVAL 576 MINUTE),
  (@p13, @bola8, NOW() - INTERVAL 4592 MINUTE),
  (@p13, @espelho, NOW() - INTERVAL 727 MINUTE),
  (@p13, @zeroum, NOW() - INTERVAL 550 MINUTE),
  (@p13, @valdemar, NOW() - INTERVAL 1561 MINUTE),
  (@p13, @jessica, NOW() - INTERVAL 3040 MINUTE),
  (@p13, @calvicio, NOW() - INTERVAL 2645 MINUTE),
  (@p13, @reflexo, NOW() - INTERVAL 3050 MINUTE),
  (@p13, @sempente, NOW() - INTERVAL 4730 MINUTE),
  (@p13, @juvenal, NOW() - INTERVAL 461 MINUTE),
  (@p13, @lisandro, NOW() - INTERVAL 3872 MINUTE),
  (@p14, @calvina, NOW() - INTERVAL 1162 MINUTE),
  (@p14, @zeroum, NOW() - INTERVAL 1577 MINUTE),
  (@p14, @valdemar, NOW() - INTERVAL 4431 MINUTE),
  (@p14, @jessica, NOW() - INTERVAL 3016 MINUTE),
  (@p14, @calvicio, NOW() - INTERVAL 212 MINUTE),
  (@p14, @reflexo, NOW() - INTERVAL 2521 MINUTE),
  (@p14, @katia, NOW() - INTERVAL 3420 MINUTE),
  (@p15, @lustroso, NOW() - INTERVAL 3345 MINUTE),
  (@p15, @calvina, NOW() - INTERVAL 3881 MINUTE),
  (@p15, @bola8, NOW() - INTERVAL 1056 MINUTE),
  (@p15, @espelho, NOW() - INTERVAL 3452 MINUTE),
  (@p15, @valdemar, NOW() - INTERVAL 5446 MINUTE),
  (@p15, @jessica, NOW() - INTERVAL 538 MINUTE),
  (@p15, @calvicio, NOW() - INTERVAL 4036 MINUTE),
  (@p15, @sempente, NOW() - INTERVAL 4503 MINUTE),
  (@p15, @katia, NOW() - INTERVAL 705 MINUTE),
  (@p15, @juvenal, NOW() - INTERVAL 1228 MINUTE),
  (@p16, @bola8, NOW() - INTERVAL 1672 MINUTE),
  (@p16, @valdemar, NOW() - INTERVAL 1828 MINUTE),
  (@p16, @jessica, NOW() - INTERVAL 3164 MINUTE),
  (@p16, @juvenal, NOW() - INTERVAL 222 MINUTE),
  (@p17, @lustroso, NOW() - INTERVAL 6713 MINUTE),
  (@p17, @calvina, NOW() - INTERVAL 364 MINUTE),
  (@p17, @zeroum, NOW() - INTERVAL 5502 MINUTE),
  (@p17, @valdemar, NOW() - INTERVAL 5154 MINUTE),
  (@p17, @jessica, NOW() - INTERVAL 4323 MINUTE),
  (@p17, @reflexo, NOW() - INTERVAL 2321 MINUTE),
  (@p17, @sempente, NOW() - INTERVAL 6753 MINUTE),
  (@p17, @katia, NOW() - INTERVAL 1921 MINUTE),
  (@p17, @juvenal, NOW() - INTERVAL 592 MINUTE),
  (@p18, @bola8, NOW() - INTERVAL 8848 MINUTE),
  (@p18, @espelho, NOW() - INTERVAL 1876 MINUTE),
  (@p18, @zeroum, NOW() - INTERVAL 245 MINUTE),
  (@p18, @valdemar, NOW() - INTERVAL 491 MINUTE),
  (@p18, @jessica, NOW() - INTERVAL 2052 MINUTE),
  (@p18, @calvicio, NOW() - INTERVAL 3997 MINUTE),
  (@p18, @katia, NOW() - INTERVAL 1769 MINUTE),
  (@p19, @lustroso, NOW() - INTERVAL 9505 MINUTE),
  (@p19, @calvina, NOW() - INTERVAL 5375 MINUTE),
  (@p19, @bola8, NOW() - INTERVAL 7988 MINUTE),
  (@p19, @espelho, NOW() - INTERVAL 8615 MINUTE),
  (@p19, @zeroum, NOW() - INTERVAL 639 MINUTE),
  (@p19, @jessica, NOW() - INTERVAL 1408 MINUTE),
  (@p19, @juvenal, NOW() - INTERVAL 1130 MINUTE),
  (@p20, @lustroso, NOW() - INTERVAL 2364 MINUTE),
  (@p20, @calvina, NOW() - INTERVAL 7519 MINUTE),
  (@p20, @reflexo, NOW() - INTERVAL 3276 MINUTE),
  (@p20, @sempente, NOW() - INTERVAL 3966 MINUTE),
  (@p20, @katia, NOW() - INTERVAL 10864 MINUTE),
  (@p20, @lisandro, NOW() - INTERVAL 8261 MINUTE),
  (@p21, @valdemar, NOW() - INTERVAL 225 MINUTE),
  (@p21, @reflexo, NOW() - INTERVAL 58 MINUTE),
  (@p21, @juvenal, NOW() - INTERVAL 215 MINUTE),
  (@p21, @lustroso, NOW() - INTERVAL 13 MINUTE),
  (@p22, @valdemar, NOW() - INTERVAL 2259 MINUTE),
  (@p23, @espelho, NOW() - INTERVAL 649 MINUTE),
  (@p24, @bola8, NOW() - INTERVAL 1699 MINUTE),
  (@p24, @sempente, NOW() - INTERVAL 1993 MINUTE),
  (@p24, @espelho, NOW() - INTERVAL 2859 MINUTE),
  (@p25, @jessica, NOW() - INTERVAL 719 MINUTE),
  (@p25, @espelho, NOW() - INTERVAL 521 MINUTE),
  (@p25, @lisandro, NOW() - INTERVAL 619 MINUTE),
  (@p26, @katia, NOW() - INTERVAL 37 MINUTE),
  (@p26, @juvenal, NOW() - INTERVAL 33 MINUTE),
  (@p26, @valdemar, NOW() - INTERVAL 13 MINUTE),
  (@p27, @calvicio, NOW() - INTERVAL 575 MINUTE),
  (@p27, @sempente, NOW() - INTERVAL 281 MINUTE),
  (@p27, @calvina, NOW() - INTERVAL 921 MINUTE),
  (@p28, @calvina, NOW() - INTERVAL 203 MINUTE);

-- ---------- Reações engraçadas ----------
INSERT IGNORE INTO post_reactions (post_id, user_id, type, created_at) VALUES
  (@p1, @calvina, 'brilhou', NOW() - INTERVAL 18 MINUTE),
  (@p1, @bola8, 'cegou', NOW() - INTERVAL 8 MINUTE),
  (@p1, @espelho, 'lustrado', NOW() - INTERVAL 14 MINUTE),
  (@p1, @jessica, 'vento_na_nuca', NOW() - INTERVAL 16 MINUTE),
  (@p1, @sempente, 'cegou', NOW() - INTERVAL 24 MINUTE),
  (@p1, @katia, 'cegou', NOW() - INTERVAL 7 MINUTE),
  (@p1, @juvenal, 'cegou', NOW() - INTERVAL 14 MINUTE),
  (@p2, @calvina, 'vento_na_nuca', NOW() - INTERVAL 32 MINUTE),
  (@p2, @bola8, 'lustrado', NOW() - INTERVAL 45 MINUTE),
  (@p2, @espelho, 'lustrado', NOW() - INTERVAL 59 MINUTE),
  (@p2, @valdemar, 'reflexo', NOW() - INTERVAL 163 MINUTE),
  (@p2, @lisandro, 'brilhou', NOW() - INTERVAL 3 MINUTE),
  (@p3, @lustroso, 'vento_na_nuca', NOW() - INTERVAL 295 MINUTE),
  (@p3, @espelho, 'brilhou', NOW() - INTERVAL 15 MINUTE),
  (@p3, @jessica, 'reflexo', NOW() - INTERVAL 319 MINUTE),
  (@p4, @zeroum, 'reflexo', NOW() - INTERVAL 450 MINUTE),
  (@p4, @jessica, 'brilhou', NOW() - INTERVAL 181 MINUTE),
  (@p4, @calvicio, 'brilhou', NOW() - INTERVAL 393 MINUTE),
  (@p4, @sempente, 'brilhou', NOW() - INTERVAL 308 MINUTE),
  (@p4, @katia, 'vento_na_nuca', NOW() - INTERVAL 157 MINUTE),
  (@p4, @juvenal, 'lustrado', NOW() - INTERVAL 375 MINUTE),
  (@p4, @lisandro, 'brilhou', NOW() - INTERVAL 192 MINUTE),
  (@p5, @lustroso, 'reflexo', NOW() - INTERVAL 365 MINUTE),
  (@p5, @zeroum, 'vento_na_nuca', NOW() - INTERVAL 633 MINUTE),
  (@p5, @calvicio, 'brilhou', NOW() - INTERVAL 231 MINUTE),
  (@p5, @katia, 'brilhou', NOW() - INTERVAL 646 MINUTE),
  (@p6, @zeroum, 'cegou', NOW() - INTERVAL 1198 MINUTE),
  (@p6, @juvenal, 'brilhou', NOW() - INTERVAL 186 MINUTE),
  (@p7, @reflexo, 'cegou', NOW() - INTERVAL 748 MINUTE),
  (@p8, @zeroum, 'cegou', NOW() - INTERVAL 1742 MINUTE),
  (@p8, @valdemar, 'cegou', NOW() - INTERVAL 1836 MINUTE),
  (@p9, @lustroso, 'brilhou', NOW() - INTERVAL 271 MINUTE),
  (@p9, @jessica, 'reflexo', NOW() - INTERVAL 2154 MINUTE),
  (@p9, @sempente, 'cegou', NOW() - INTERVAL 432 MINUTE),
  (@p9, @katia, 'cegou', NOW() - INTERVAL 1437 MINUTE),
  (@p9, @lisandro, 'lustrado', NOW() - INTERVAL 389 MINUTE),
  (@p10, @lustroso, 'vento_na_nuca', NOW() - INTERVAL 1712 MINUTE),
  (@p10, @calvina, 'cegou', NOW() - INTERVAL 208 MINUTE),
  (@p10, @espelho, 'cegou', NOW() - INTERVAL 10 MINUTE),
  (@p10, @valdemar, 'lustrado', NOW() - INTERVAL 343 MINUTE),
  (@p10, @calvicio, 'vento_na_nuca', NOW() - INTERVAL 212 MINUTE),
  (@p11, @zeroum, 'brilhou', NOW() - INTERVAL 2438 MINUTE),
  (@p11, @jessica, 'reflexo', NOW() - INTERVAL 2290 MINUTE),
  (@p11, @calvicio, 'reflexo', NOW() - INTERVAL 91 MINUTE),
  (@p12, @lustroso, 'brilhou', NOW() - INTERVAL 4180 MINUTE),
  (@p12, @calvina, 'lustrado', NOW() - INTERVAL 2597 MINUTE),
  (@p12, @espelho, 'vento_na_nuca', NOW() - INTERVAL 2393 MINUTE),
  (@p12, @jessica, 'vento_na_nuca', NOW() - INTERVAL 2225 MINUTE),
  (@p12, @calvicio, 'reflexo', NOW() - INTERVAL 3080 MINUTE),
  (@p12, @sempente, 'reflexo', NOW() - INTERVAL 1284 MINUTE),
  (@p12, @juvenal, 'lustrado', NOW() - INTERVAL 598 MINUTE),
  (@p12, @lisandro, 'brilhou', NOW() - INTERVAL 3778 MINUTE),
  (@p13, @calvina, 'lustrado', NOW() - INTERVAL 576 MINUTE),
  (@p13, @bola8, 'brilhou', NOW() - INTERVAL 4592 MINUTE),
  (@p13, @espelho, 'brilhou', NOW() - INTERVAL 727 MINUTE),
  (@p13, @zeroum, 'reflexo', NOW() - INTERVAL 550 MINUTE),
  (@p13, @jessica, 'vento_na_nuca', NOW() - INTERVAL 3040 MINUTE),
  (@p13, @calvicio, 'brilhou', NOW() - INTERVAL 2645 MINUTE),
  (@p13, @juvenal, 'lustrado', NOW() - INTERVAL 461 MINUTE),
  (@p13, @lisandro, 'cegou', NOW() - INTERVAL 3872 MINUTE),
  (@p14, @calvina, 'cegou', NOW() - INTERVAL 1162 MINUTE),
  (@p15, @lustroso, 'lustrado', NOW() - INTERVAL 3345 MINUTE),
  (@p15, @valdemar, 'brilhou', NOW() - INTERVAL 5446 MINUTE),
  (@p15, @jessica, 'vento_na_nuca', NOW() - INTERVAL 538 MINUTE),
  (@p15, @sempente, 'lustrado', NOW() - INTERVAL 4503 MINUTE),
  (@p15, @katia, 'reflexo', NOW() - INTERVAL 705 MINUTE),
  (@p16, @zeroum, 'cegou', NOW() - INTERVAL 2655 MINUTE),
  (@p16, @sempente, 'cegou', NOW() - INTERVAL 1694 MINUTE),
  (@p17, @zeroum, 'cegou', NOW() - INTERVAL 5502 MINUTE),
  (@p17, @jessica, 'vento_na_nuca', NOW() - INTERVAL 4323 MINUTE),
  (@p17, @calvicio, 'vento_na_nuca', NOW() - INTERVAL 3646 MINUTE),
  (@p17, @juvenal, 'reflexo', NOW() - INTERVAL 592 MINUTE),
  (@p17, @lisandro, 'cegou', NOW() - INTERVAL 6254 MINUTE),
  (@p18, @lustroso, 'lustrado', NOW() - INTERVAL 7284 MINUTE),
  (@p18, @valdemar, 'reflexo', NOW() - INTERVAL 491 MINUTE),
  (@p18, @reflexo, 'cegou', NOW() - INTERVAL 8485 MINUTE),
  (@p18, @katia, 'vento_na_nuca', NOW() - INTERVAL 1769 MINUTE),
  (@p18, @lisandro, 'brilhou', NOW() - INTERVAL 756 MINUTE),
  (@p19, @lustroso, 'lustrado', NOW() - INTERVAL 9505 MINUTE),
  (@p19, @bola8, 'cegou', NOW() - INTERVAL 7988 MINUTE),
  (@p19, @zeroum, 'lustrado', NOW() - INTERVAL 639 MINUTE),
  (@p19, @reflexo, 'cegou', NOW() - INTERVAL 1752 MINUTE),
  (@p19, @sempente, 'reflexo', NOW() - INTERVAL 1897 MINUTE),
  (@p19, @juvenal, 'brilhou', NOW() - INTERVAL 1130 MINUTE),
  (@p20, @lustroso, 'lustrado', NOW() - INTERVAL 2364 MINUTE),
  (@p20, @bola8, 'cegou', NOW() - INTERVAL 227 MINUTE),
  (@p20, @zeroum, 'brilhou', NOW() - INTERVAL 9747 MINUTE),
  (@p20, @sempente, 'reflexo', NOW() - INTERVAL 3966 MINUTE),
  (@p20, @katia, 'reflexo', NOW() - INTERVAL 10864 MINUTE),
  (@p20, @juvenal, 'lustrado', NOW() - INTERVAL 5225 MINUTE),
  (@p21, @valdemar, 'reflexo', NOW() - INTERVAL 225 MINUTE),
  (@p21, @reflexo, 'brilhou', NOW() - INTERVAL 58 MINUTE),
  (@p21, @lustroso, 'vento_na_nuca', NOW() - INTERVAL 13 MINUTE),
  (@p22, @valdemar, 'brilhou', NOW() - INTERVAL 2259 MINUTE),
  (@p22, @reflexo, 'reflexo', NOW() - INTERVAL 2174 MINUTE),
  (@p23, @zeroum, 'cegou', NOW() - INTERVAL 638 MINUTE),
  (@p25, @jessica, 'reflexo', NOW() - INTERVAL 719 MINUTE),
  (@p25, @espelho, 'lustrado', NOW() - INTERVAL 521 MINUTE),
  (@p25, @katia, 'cegou', NOW() - INTERVAL 803 MINUTE),
  (@p26, @bola8, 'brilhou', NOW() - INTERVAL 30 MINUTE),
  (@p27, @juvenal, 'vento_na_nuca', NOW() - INTERVAL 2155 MINUTE),
  (@p28, @katia, 'vento_na_nuca', NOW() - INTERVAL 178 MINUTE);

-- ---------- Comentários ----------
INSERT INTO comments (post_id, user_id, content, created_at) VALUES
  (@p1, @bola8, 'Verdade absoluta.', NOW() - INTERVAL 8 MINUTE),
  (@p1, @reflexo, 'Faz um tutorial, por favor!', NOW() - INTERVAL 24 MINUTE),
  (@p1, @sempente, 'Aplaudindo de pé (e brilhando).', NOW() - INTERVAL 24 MINUTE),
  (@p2, @lustroso, 'Aplaudindo de pé (e brilhando).', NOW() - INTERVAL 131 MINUTE),
  (@p2, @espelho, 'Que brilho, meu Deus! 😎', NOW() - INTERVAL 59 MINUTE),
  (@p2, @valdemar, 'Isso aqui é terapia.', NOW() - INTERVAL 163 MINUTE),
  (@p4, @sempente, 'Meu barbeiro está desempregado graças a esse grupo.', NOW() - INTERVAL 308 MINUTE),
  (@p5, @lustroso, 'KKKKKKKK chorei', NOW() - INTERVAL 365 MINUTE),
  (@p5, @calvina, 'KKKKKKKK chorei', NOW() - INTERVAL 80 MINUTE),
  (@p5, @reflexo, 'O reflexo desse post queimou minha retina.', NOW() - INTERVAL 779 MINUTE),
  (@p6, @lustroso, 'Isso aqui é terapia.', NOW() - INTERVAL 747 MINUTE),
  (@p6, @jessica, 'Me identifiquei demais.', NOW() - INTERVAL 1272 MINUTE),
  (@p6, @calvicio, 'KKKKKKKK chorei', NOW() - INTERVAL 1249 MINUTE),
  (@p7, @lustroso, 'Isso é poesia careca.', NOW() - INTERVAL 1432 MINUTE),
  (@p7, @jessica, 'O reflexo desse post queimou minha retina.', NOW() - INTERVAL 447 MINUTE),
  (@p7, @lisandro, 'Eu e minha cabeça agradecemos.', NOW() - INTERVAL 298 MINUTE),
  (@p8, @lustroso, 'Me identifiquei demais.', NOW() - INTERVAL 892 MINUTE),
  (@p8, @bola8, 'Faz um tutorial, por favor!', NOW() - INTERVAL 878 MINUTE),
  (@p8, @espelho, 'Isso aqui é terapia.', NOW() - INTERVAL 1521 MINUTE),
  (@p9, @lustroso, 'Lisura nível profissional.', NOW() - INTERVAL 271 MINUTE),
  (@p9, @jessica, 'Aplaudindo de pé (e brilhando).', NOW() - INTERVAL 2154 MINUTE),
  (@p10, @lustroso, 'KKKKKKKK chorei', NOW() - INTERVAL 1712 MINUTE),
  (@p10, @calvina, 'O reflexo desse post queimou minha retina.', NOW() - INTERVAL 208 MINUTE),
  (@p10, @sempente, 'Isso aqui é terapia.', NOW() - INTERVAL 447 MINUTE),
  (@p11, @valdemar, 'KKKKKKKK chorei', NOW() - INTERVAL 2784 MINUTE),
  (@p12, @calvina, 'O reflexo desse post queimou minha retina.', NOW() - INTERVAL 2597 MINUTE),
  (@p12, @valdemar, 'Melhor rede social que existe.', NOW() - INTERVAL 2894 MINUTE),
  (@p12, @reflexo, 'Que brilho, meu Deus! 😎', NOW() - INTERVAL 2723 MINUTE),
  (@p13, @calvina, 'Verdade absoluta.', NOW() - INTERVAL 576 MINUTE),
  (@p13, @bola8, 'KKKKKKKK chorei', NOW() - INTERVAL 4592 MINUTE),
  (@p13, @zeroum, 'Verdade absoluta.', NOW() - INTERVAL 550 MINUTE),
  (@p14, @lustroso, 'KKKKKKKK chorei', NOW() - INTERVAL 5241 MINUTE),
  (@p14, @zeroum, 'Isso aqui é terapia.', NOW() - INTERVAL 1577 MINUTE),
  (@p14, @calvicio, 'Precisei colocar óculos escuros pra ler esse post.', NOW() - INTERVAL 212 MINUTE),
  (@p15, @bola8, 'Verdade absoluta.', NOW() - INTERVAL 1056 MINUTE),
  (@p15, @espelho, 'Me identifiquei demais.', NOW() - INTERVAL 3452 MINUTE),
  (@p15, @jessica, 'Eu e minha cabeça agradecemos.', NOW() - INTERVAL 538 MINUTE),
  (@p16, @bola8, 'Melhor rede social que existe.', NOW() - INTERVAL 1672 MINUTE),
  (@p17, @bola8, 'Salvei pra mostrar pros meus filhos.', NOW() - INTERVAL 6801 MINUTE),
  (@p17, @zeroum, 'O reflexo desse post queimou minha retina.', NOW() - INTERVAL 5502 MINUTE),
  (@p17, @valdemar, 'KKKKKKKK chorei', NOW() - INTERVAL 5154 MINUTE),
  (@p18, @reflexo, 'KKKKKKKK chorei', NOW() - INTERVAL 8485 MINUTE),
  (@p18, @sempente, 'O reflexo desse post queimou minha retina.', NOW() - INTERVAL 7298 MINUTE),
  (@p19, @sempente, 'Eu e minha cabeça agradecemos.', NOW() - INTERVAL 1897 MINUTE),
  (@p20, @katia, 'Salvei pra mostrar pros meus filhos.', NOW() - INTERVAL 10864 MINUTE),
  (@p21, @reflexo, 'Isso aqui é terapia.', NOW() - INTERVAL 58 MINUTE),
  (@p23, @calvicio, 'Que brilho, meu Deus! 😎', NOW() - INTERVAL 557 MINUTE),
  (@p24, @bola8, 'Que brilho, meu Deus! 😎', NOW() - INTERVAL 1699 MINUTE),
  (@p24, @sempente, 'Brilha muito! ✨', NOW() - INTERVAL 1993 MINUTE),
  (@p25, @lisandro, 'O reflexo desse post queimou minha retina.', NOW() - INTERVAL 619 MINUTE),
  (@p26, @juvenal, 'Isso aqui é terapia.', NOW() - INTERVAL 33 MINUTE),
  (@p27, @calvicio, 'Eu e minha cabeça agradecemos.', NOW() - INTERVAL 575 MINUTE),
  (@p28, @juvenal, 'Verdade absoluta.', NOW() - INTERVAL 95 MINUTE),
  (@p28, @calvina, 'Isso aqui é terapia.', NOW() - INTERVAL 203 MINUTE),
  (@p3, @calvicio, 'Valeu, gente! Vocês são a melhor rede de apoio. 🥹', NOW() - INTERVAL 6 MINUTE),
  (@p7, @zeroum, 'A favor é pra quem tem medo, admitam.', NOW() - INTERVAL 18 MINUTE),
  (@p9, @juvenal, 'Vou testar a do elástico! Obrigado!', NOW() - INTERVAL 13 MINUTE),
  (@p22, @juvenal, 'Agora já são só 1 corte por semana. Evoluindo!', NOW() - INTERVAL 17 MINUTE);

-- ---------- Chat privado ----------
INSERT INTO conversations (user_a_id, user_b_id, created_at) VALUES (LEAST(@lustroso, @calvicio), GREATEST(@lustroso, @calvicio), NOW() - INTERVAL 1440 MINUTE);
SET @c1 = LAST_INSERT_ID();
INSERT INTO messages (conversation_id, sender_id, content, read_at, created_at) VALUES
  (@c1, @lustroso, 'Fala, professor! Vi seu post. Como tá a adaptação?', NOW() - INTERVAL 175 MINUTE, NOW() - INTERVAL 180 MINUTE),
  (@c1, @calvicio, 'Ainda estranho, Seu Lustroso. O vento é muito gelado.', NOW() - INTERVAL 158 MINUTE, NOW() - INTERVAL 163 MINUTE),
  (@c1, @lustroso, 'Normal! Em 3 meses você nem lembra. Já comprou protetor?', NOW() - INTERVAL 141 MINUTE, NOW() - INTERVAL 146 MINUTE),
  (@c1, @calvicio, 'Comprei FPS 50...', NOW() - INTERVAL 124 MINUTE, NOW() - INTERVAL 129 MINUTE),
  (@c1, @lustroso, 'Pouco! Vai de 70 no mínimo. 😎', NULL, NOW() - INTERVAL 112 MINUTE);
INSERT INTO conversations (user_a_id, user_b_id, created_at) VALUES (LEAST(@calvina, @katia), GREATEST(@calvina, @katia), NOW() - INTERVAL 2880 MINUTE);
SET @c2 = LAST_INSERT_ID();
INSERT INTO messages (conversation_id, sender_id, content, read_at, created_at) VALUES
  (@c2, @calvina, 'Kátia, amei o post do antes e depois!', NOW() - INTERVAL 355 MINUTE, NOW() - INTERVAL 360 MINUTE),
  (@c2, @katia, 'Obrigada, Calvina! Demorei pra ter coragem de postar.', NOW() - INTERVAL 338 MINUTE, NOW() - INTERVAL 343 MINUTE),
  (@c2, @calvina, 'Ficou lindo. Vamos marcar um café dos carecas?', NOW() - INTERVAL 321 MINUTE, NOW() - INTERVAL 326 MINUTE),
  (@c2, @katia, 'Bora! Sábado?', NULL, NOW() - INTERVAL 309 MINUTE);
INSERT INTO conversations (user_a_id, user_b_id, created_at) VALUES (LEAST(@bola8, @zeroum), GREATEST(@bola8, @zeroum), NOW() - INTERVAL 4320 MINUTE);
SET @c3 = LAST_INSERT_ID();
INSERT INTO messages (conversation_id, sender_id, content, read_at, created_at) VALUES
  (@c3, @bola8, 'Zero-Um, a favor ou contra no final?', NOW() - INTERVAL 535 MINUTE, NOW() - INTERVAL 540 MINUTE),
  (@c3, @zeroum, 'Contra, óbvio. A favor é pra amador.', NOW() - INTERVAL 518 MINUTE, NOW() - INTERVAL 523 MINUTE),
  (@c3, @bola8, 'Então tá, vou te banir do grupo 😂', NULL, NOW() - INTERVAL 506 MINUTE);
INSERT INTO conversations (user_a_id, user_b_id, created_at) VALUES (LEAST(@reflexo, @juvenal), GREATEST(@reflexo, @juvenal), NOW() - INTERVAL 5760 MINUTE);
SET @c4 = LAST_INSERT_ID();
INSERT INTO messages (conversation_id, sender_id, content, read_at, created_at) VALUES
  (@c4, @reflexo, 'Juvenal, bem-vindo ao time! Qualquer dúvida chama.', NOW() - INTERVAL 715 MINUTE, NOW() - INTERVAL 720 MINUTE),
  (@c4, @juvenal, 'Valeu, Bruno! A touca continua escorregando.', NOW() - INTERVAL 698 MINUTE, NOW() - INTERVAL 703 MINUTE),
  (@c4, @reflexo, 'Usa uma com elástico. E passa protetor por baixo!', NULL, NOW() - INTERVAL 686 MINUTE);
INSERT INTO conversations (user_a_id, user_b_id, created_at) VALUES (LEAST(@espelho, @jessica), GREATEST(@espelho, @jessica), NOW() - INTERVAL 7200 MINUTE);
SET @c5 = LAST_INSERT_ID();
INSERT INTO messages (conversation_id, sender_id, content, read_at, created_at) VALUES
  (@c5, @espelho, 'Jéssica, qual navalha você usa?', NOW() - INTERVAL 895 MINUTE, NOW() - INTERVAL 900 MINUTE),
  (@c5, @jessica, 'Uma clássica de cabo de madeira. Te mando o link depois.', NOW() - INTERVAL 878 MINUTE, NOW() - INTERVAL 883 MINUTE),
  (@c5, @espelho, 'Fechou!', NULL, NOW() - INTERVAL 866 MINUTE);
INSERT INTO conversations (user_a_id, user_b_id, created_at) VALUES (LEAST(@lisandro, @valdemar), GREATEST(@lisandro, @valdemar), NOW() - INTERVAL 8640 MINUTE);
SET @c6 = LAST_INSERT_ID();
INSERT INTO messages (conversation_id, sender_id, content, read_at, created_at) VALUES
  (@c6, @lisandro, 'Valdemar, recebemos uma denúncia sobre a franjinha lateral 👀', NOW() - INTERVAL 1075 MINUTE, NOW() - INTERVAL 1080 MINUTE),
  (@c6, @valdemar, 'É calúnia! Ela é decorativa.', NOW() - INTERVAL 1058 MINUTE, NOW() - INTERVAL 1063 MINUTE),
  (@c6, @lisandro, 'Vou deixar passar dessa vez. 😄', NULL, NOW() - INTERVAL 1046 MINUTE);

-- ---------- Denúncias (para o painel admin) ----------
INSERT INTO reports (reporter_id, target_type, target_id, reason, status, created_at) VALUES
  (@juvenal, 'post', @p16, 'Apareceu um boné na história. Suspeito de esconder cabelo.', 'pendente', NOW() - INTERVAL 300 MINUTE),
  (@sempente, 'user', @valdemar, 'Perfil com franjinha lateral não declarada.', 'pendente', NOW() - INTERVAL 1440 MINUTE),
  (@bola8, 'comment', (SELECT MIN(id) FROM comments WHERE post_id = @p7), 'Defendeu passar a maquininha a favor. Inaceitável.', 'descartado', NOW() - INTERVAL 2880 MINUTE);

-- ---------- Notificações (geradas a partir do que foi criado acima) ----------
-- As de mais de 2 dias já aparecem como lidas.
INSERT INTO notifications (user_id, actor_id, type, post_id, created_at, read_at)
SELECT p.user_id, l.user_id, 'like', p.id, l.created_at, IF(l.created_at < NOW() - INTERVAL 2 DAY, l.created_at, NULL)
FROM post_likes l JOIN posts p ON p.id = l.post_id
WHERE p.user_id IN (SELECT id FROM users WHERE email LIKE '%@baldup.seed') AND l.user_id <> p.user_id;
INSERT INTO notifications (user_id, actor_id, type, post_id, reaction_type, created_at, read_at)
SELECT p.user_id, r.user_id, 'reaction', p.id, r.type, r.created_at, IF(r.created_at < NOW() - INTERVAL 2 DAY, r.created_at, NULL)
FROM post_reactions r JOIN posts p ON p.id = r.post_id
WHERE p.user_id IN (SELECT id FROM users WHERE email LIKE '%@baldup.seed') AND r.user_id <> p.user_id;
INSERT INTO notifications (user_id, actor_id, type, post_id, preview, created_at, read_at)
SELECT p.user_id, c.user_id, 'comment', p.id, LEFT(c.content, 140), c.created_at, IF(c.created_at < NOW() - INTERVAL 2 DAY, c.created_at, NULL)
FROM comments c JOIN posts p ON p.id = c.post_id
WHERE p.user_id IN (SELECT id FROM users WHERE email LIKE '%@baldup.seed') AND c.user_id <> p.user_id;
INSERT INTO notifications (user_id, actor_id, type, created_at, read_at)
SELECT f.following_id, f.follower_id, 'follow', f.created_at, IF(f.created_at < NOW() - INTERVAL 2 DAY, f.created_at, NULL)
FROM follows f
WHERE f.follower_id IN (SELECT id FROM users WHERE email LIKE '%@baldup.seed')
  AND f.following_id IN (SELECT id FROM users WHERE email LIKE '%@baldup.seed');
-- Mensagens ainda não lidas: uma notificação por remetente, com a última prévia
INSERT INTO notifications (user_id, actor_id, type, preview, created_at)
SELECT IF(c.user_a_id = m.sender_id, c.user_b_id, c.user_a_id), m.sender_id, 'message', LEFT(m.content, 140), m.created_at
FROM messages m JOIN conversations c ON c.id = m.conversation_id
WHERE m.read_at IS NULL AND m.sender_id IN (SELECT id FROM users WHERE email LIKE '%@baldup.seed');

-- ---------- Boas-vindas para os usuários de verdade ----------
-- Quem já tem conta (você e o grupo) ganha seguidores, curtidas e
-- uma mensagem do Seu Lustroso, para o sininho e o chat não ficarem vazios.
INSERT IGNORE INTO follows (follower_id, following_id, created_at)
SELECT s.id, r.id, NOW() - INTERVAL (s.id % 9 + 1) HOUR
FROM users s JOIN (SELECT id FROM users WHERE email NOT LIKE '%@baldup.seed' AND is_banned = FALSE) r
WHERE s.email IN ('lustroso@baldup.seed', 'calvina@baldup.seed', 'reflexo@baldup.seed', 'katia@baldup.seed', 'espelho@baldup.seed');
INSERT INTO notifications (user_id, actor_id, type, created_at)
SELECT f.following_id, f.follower_id, 'follow', f.created_at
FROM follows f
WHERE f.follower_id IN (SELECT id FROM users WHERE email LIKE '%@baldup.seed')
  AND f.following_id IN (SELECT id FROM users WHERE email NOT LIKE '%@baldup.seed' AND is_banned = FALSE);
-- Curtidas e uma reação nos 3 posts mais recentes de cada usuário de verdade
INSERT IGNORE INTO post_likes (post_id, user_id, created_at)
SELECT p.id, s.id, NOW() - INTERVAL (s.id % 5 + 1) HOUR
FROM posts p JOIN users s ON s.email IN ('lustroso@baldup.seed', 'calvina@baldup.seed', 'bola8@baldup.seed', 'jessica@baldup.seed')
WHERE p.user_id IN (SELECT id FROM users WHERE email NOT LIKE '%@baldup.seed' AND is_banned = FALSE)
  AND p.id IN (SELECT id FROM (SELECT p2.id, ROW_NUMBER() OVER (PARTITION BY p2.user_id ORDER BY p2.created_at DESC) AS n FROM posts p2) t WHERE t.n <= 3);
INSERT IGNORE INTO post_reactions (post_id, user_id, type, created_at)
SELECT p.id, @espelho, 'cegou', NOW() - INTERVAL 30 MINUTE
FROM posts p
WHERE p.user_id IN (SELECT id FROM users WHERE email NOT LIKE '%@baldup.seed' AND is_banned = FALSE)
  AND p.id IN (SELECT id FROM (SELECT p2.id, ROW_NUMBER() OVER (PARTITION BY p2.user_id ORDER BY p2.created_at DESC) AS n FROM posts p2) t WHERE t.n <= 3);
INSERT INTO notifications (user_id, actor_id, type, post_id, created_at)
SELECT p.user_id, l.user_id, 'like', p.id, l.created_at
FROM post_likes l JOIN posts p ON p.id = l.post_id
WHERE p.user_id IN (SELECT id FROM users WHERE email NOT LIKE '%@baldup.seed' AND is_banned = FALSE) AND l.user_id IN (SELECT id FROM users WHERE email LIKE '%@baldup.seed');
INSERT INTO notifications (user_id, actor_id, type, post_id, reaction_type, created_at)
SELECT p.user_id, r.user_id, 'reaction', p.id, r.type, r.created_at
FROM post_reactions r JOIN posts p ON p.id = r.post_id
WHERE p.user_id IN (SELECT id FROM users WHERE email NOT LIKE '%@baldup.seed' AND is_banned = FALSE) AND r.user_id IN (SELECT id FROM users WHERE email LIKE '%@baldup.seed');
-- Mensagem de boas-vindas
INSERT IGNORE INTO conversations (user_a_id, user_b_id, created_at)
SELECT LEAST(@lustroso, r.id), GREATEST(@lustroso, r.id), NOW() - INTERVAL 20 MINUTE FROM (SELECT id FROM users WHERE email NOT LIKE '%@baldup.seed' AND is_banned = FALSE) r;
INSERT INTO messages (conversation_id, sender_id, content, created_at)
SELECT c.id, @lustroso, 'Bem-vindo ao baldUp! Aqui cabelo é opcional e brilho é obrigatório. Qualquer dúvida sobre navalha, é só chamar. ✨', NOW() - INTERVAL 20 MINUTE
FROM conversations c JOIN (SELECT id FROM users WHERE email NOT LIKE '%@baldup.seed' AND is_banned = FALSE) r
  ON c.user_a_id = LEAST(@lustroso, r.id) AND c.user_b_id = GREATEST(@lustroso, r.id);
INSERT INTO notifications (user_id, actor_id, type, preview, created_at)
SELECT r.id, @lustroso, 'message', LEFT('Bem-vindo ao baldUp! Aqui cabelo é opcional e brilho é obrigatório. Qualquer dúvida sobre navalha, é só chamar. ✨', 140), NOW() - INTERVAL 20 MINUTE FROM (SELECT id FROM users WHERE email NOT LIKE '%@baldup.seed' AND is_banned = FALSE) r;

SELECT CONCAT('✨ Seed pronta: ', (SELECT COUNT(*) FROM users WHERE email LIKE '%@baldup.seed'), ' carecas, ',
  (SELECT COUNT(*) FROM posts p JOIN users u ON u.id = p.user_id WHERE u.email LIKE '%@baldup.seed'), ' posts. Senha: careca123') AS resultado;
SET SQL_SAFE_UPDATES = @old_safe;

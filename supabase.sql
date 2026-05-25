-- Supabase/Postgres schema for MPI quiz app

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  nama TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  foto TEXT DEFAULT 'assets/img/default-avatar.svg',
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  bio TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS questions (
  id SERIAL PRIMARY KEY,
  question TEXT NOT NULL UNIQUE,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_answer CHAR(1) NOT NULL,
  domain TEXT NOT NULL DEFAULT 'Sains dan Lingkungan'
);

CREATE TABLE IF NOT EXISTS scores (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  correct_answers INTEGER NOT NULL,
  wrong_answers INTEGER NOT NULL,
  completion_time TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO users (nama, username, email, password, role)
VALUES (
  'Admin Sistem',
  'admin',
  'admin@quizapp.local',
  '$2y$10$8UEK0aysPagdCbHz2bztvO3YIppLjpwDKyr4DTvaAH3t4UzAEIrIu',
  'admin'
)
ON CONFLICT (username) DO NOTHING;

INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer, domain)
VALUES (
  'Apa ibukota Indonesia?',
  'Bandung',
  'Jakarta',
  'Surabaya',
  'Medan',
  'B',
  'Geografi dan Sejarah Global'
)
ON CONFLICT DO NOTHING;

INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer, domain)
VALUES (
  'Planet paling dekat dengan Matahari adalah?',
  'Merkurius',
  'Venus',
  'Bumi',
  'Mars',
  'A',
  'Sains dan Lingkungan'
)
ON CONFLICT DO NOTHING;

INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer, domain)
VALUES (
  'Bahasa resmi Perserikatan Bangsa-Bangsa bukan termasuk?',
  'Arab',
  'Perancis',
  'Portugis',
  'Rusia',
  'C',
  'Seni, Budaya, dan Humaniora'
)
ON CONFLICT DO NOTHING;

INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer, domain)
VALUES (
  'Tiga warna primer dalam seni visual adalah?',
  'Merah, kuning, biru',
  'Hijau, ungu, oranye',
  'Hitam, putih, abu-abu',
  'Coklat, merah, biru',
  'A',
  'Seni, Budaya, dan Humaniora'
)
ON CONFLICT DO NOTHING;

INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer, domain)
VALUES (
  'Presiden pertama Republik Indonesia adalah?',
  'Soekarno',
  'Soeharto',
  'Habibie',
  'Megawati',
  'A',
  'Geografi dan Sejarah Global'
)
ON CONFLICT DO NOTHING;

INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer, domain)
VALUES (
  'Simbol kimia untuk emas adalah?',
  'Ag',
  'Au',
  'Fe',
  'Pb',
  'B',
  'Sains dan Lingkungan'
)
ON CONFLICT DO NOTHING;

INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer, domain)
VALUES (
  'Tahun Proklamasi Kemerdekaan RI adalah?',
  '1945',
  '1950',
  '1942',
  '1948',
  'A',
  'Geografi dan Sejarah Global'
)
ON CONFLICT DO NOTHING;

INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer, domain)
VALUES (
  'Gunung tertinggi di dunia adalah?',
  'Gunung Everest',
  'K2',
  'Kangchenjunga',
  'Lhotse',
  'A',
  'Geografi dan Sejarah Global'
)
ON CONFLICT DO NOTHING;

INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer, domain)
VALUES (
  'Organ tubuh yang berfungsi memompa darah adalah?',
  'Paru-paru',
  'Ginjal',
  'Jantung',
  'Hati',
  'C',
  'Sains dan Lingkungan'
)
ON CONFLICT DO NOTHING;

INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer, domain)
VALUES (
  'Benua terkecil di dunia adalah?',
  'Australia',
  'Eropa',
  'Antartika',
  'Amerika Selatan',
  'A',
  'Geografi dan Sejarah Global'
)
ON CONFLICT DO NOTHING;

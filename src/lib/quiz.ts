export function normalizeCorrectAnswer(question: { correct_answer?: string | number | null }) {
  const stored = String(question.correct_answer ?? '').trim().toUpperCase();
  if (['A', 'B', 'C', 'D'].includes(stored)) {
    return stored;
  }

  if (/^[0-3]$/.test(stored)) {
    return ['A', 'B', 'C', 'D'][Number(stored)] ?? stored;
  }

  return stored;
}

export function classifyDomain(question: { question?: string; option_a?: string; option_b?: string; option_c?: string; option_d?: string }) {
  const text = `${question.question || ''} ${question.option_a || ''} ${question.option_b || ''} ${question.option_c || ''} ${question.option_d || ''}`.toLowerCase();

  if (/lawan kata|bahasa resmi|warna primer|seni|musik|budaya|literatur|humaniora|filosofi|teater|drama|puisi|tradisi|kesenian|etnis|karya|rupa|ritual/.test(text)) {
    return 'Seni, Budaya, dan Humaniora';
  }

  if (/planet|matahari|kimia|emas|organ|tubuh|jantung|paru|ginjal|hati|sains|lingkungan|energi|air|bumi|fotosintesis|biologi|fisika|ekologi|habitat|siklus|cuaca|iklim/.test(text)) {
    return 'Sains dan Lingkungan';
  }

  if (/teknologi|komputer|digital|internet|aplikasi|software|hardware|sistem|data|algoritma|otomatis|robot|kode|platform|digitalisasi|iot|smartphone|network|website|ui|ux/.test(text)) {
    return 'Teknologi dan Digitalisasi';
  }

  if (/ibukota|benua|gunung|negara|presiden|proklamasi|tahun|kota|bulan|sejarah|indonesia|geo|geografi|global|lokasi|wilayah/.test(text)) {
    return 'Geografi dan Sejarah Global';
  }

  return 'Sains dan Lingkungan';
}

export function buildQuestionPayload(question: any, currentIndex: number, total: number) {
  return {
    id: question.id,
    question: question.question,
    options: {
      A: question.option_a,
      B: question.option_b,
      C: question.option_c,
      D: question.option_d,
    },
    domain: classifyDomain(question),
    currentIndex: currentIndex + 1,
    total,
  };
}

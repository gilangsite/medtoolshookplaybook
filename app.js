// Medtools TikTok Content Playbook - Interactive JavaScript

// ============================================
// DATA: 100+ HOOKS LIBRARY
// ============================================
const hooksData = [
  // ASPIRATIONAL HOOKS (20+)
  {
    category: 'aspirational',
    hook: 'Stetoskop impian ribuan FK—sekarang mulai [harga]',
    bestFor: 'Gear hero video',
    context: 'Konten yang showcase premium alat, aspirational feel',
    example: 'Gesper Littmann idaman, siapa yang ngidam dari preklinik?'
  },
  {
    category: 'aspirational',
    hook: 'Ribuan koas udah punya Littmann ini, kamu kapan?',
    bestFor: 'Social proof + aspirasi',
    context: 'Testimonial feel, built FOMO',
    example: 'Batch koas 2024 mostly punya ini—bukan kebetulan'
  },
  {
    category: 'aspirational',
    hook: 'Ini alat yang bikin senior kamu terlihat pro di skill lab',
    bestFor: 'Professional positioning',
    context: 'Appeal ke status & image',
    example: 'Simulan karir dengan impression pertama yang kuat'
  },
  {
    category: 'aspirational',
    hook: 'Dari mahasiswa biasa jadi "yang punya alat bagus" di grup koas',
    bestFor: 'Personal transformation',
    context: 'Psy appeal—belonging & status',
    example: 'Alat bagus jadi pembicaraan positif di grup'
  },
  {
    category: 'aspirational',
    hook: 'Alat favorit dokter spesialis, sekarang bisa kamu punya dari semester awal',
    bestFor: 'Expert validation + early aspiration',
    context: 'Dokter expert choice',
    example: 'Profesi kamu panjangi—mulai dari alat yang benar'
  },
  {
    category: 'aspirational',
    hook: 'Gelang tanda koas—nanti harus punya ini dulu sebelum pakai',
    bestFor: 'Requirement framing',
    context: 'Make it a "must-have"',
    example: 'Kalau pengin terlihat legit sebagai coass'
  },
  {
    category: 'aspirational',
    hook: 'Ingin lihat di cermin dan bilang "gue ready untuk OSCE"? Mulai dari sini',
    bestFor: 'Confidence & readiness',
    context: 'Internal validation trigger',
    example: 'Kepercayaan diri visible dari alat yang dipilih'
  },
  {
    category: 'aspirational',
    hook: 'Gesture profesional dimulai dari pilihan alat yang tepat',
    bestFor: 'Professionalism angle',
    context: 'Non-verbal communication',
    example: 'Alat reflect siapa kamu di mata pasien'
  },
  {
    category: 'aspirational',
    hook: 'Seorang coass told me: "Alat yang aku beli di Medtools bisa aku pakai sampai jadi dokter"',
    bestFor: 'Testimonial video',
    context: 'Long-term value, investment narrative',
    example: 'Real quote dari pembeli'
  },
  {
    category: 'aspirational',
    hook: 'Punya alat sendiri vs pinjam milik temen—bedanya besar banget di praktek',
    bestFor: 'Ownership benefit',
    context: 'Independence & reliability',
    example: 'Autonomy yang kasih confidence di skill lab'
  },
  {
    category: 'aspirational',
    hook: 'Stetoskop yang kamu pakai, orang akan inget—pilih yang tepat',
    bestFor: 'Personal brand',
    context: 'Visual memory trigger',
    example: 'Alat jadi signature style kamu'
  },
  {
    category: 'aspirational',
    hook: 'Gear up seperti senior yang udah berpengalaman',
    bestFor: 'Status leveling-up',
    context: 'Match senior\'s kit',
    example: 'Skip learning curve, adopt best practices early'
  },
  {
    category: 'aspirational',
    hook: 'Milestone pertama jadi "dokter muda"? Mulai dengan alat yang tepat',
    bestFor: 'Life milestone framing',
    context: 'Rite of passage',
    example: 'Investment dalam diri sendiri'
  },
  {
    category: 'aspirational',
    hook: 'Kepercayaan diri FK dimulai dari alat yang kamu punya',
    bestFor: 'Confidence building',
    context: 'Psychological edge',
    example: 'Tools shape mindset'
  },
  {
    category: 'aspirational',
    hook: 'Paket alat yang bikin kamu siap menghadapi apa saja di blok',
    bestFor: 'Preparedness angle',
    context: 'Anxiety relief—"punya senjata"',
    example: 'Coverage lengkap untuk semua scenario'
  },
  {
    category: 'aspirational',
    hook: 'Kualitas alat = kualitas assessment diri di depan dosen',
    bestFor: 'Perception management',
    context: 'External judgment implication',
    example: 'First impression dari alat yang dipilih'
  },
  {
    category: 'aspirational',
    hook: 'Dari MABA bingung sampai OSCE percaya diri—alat bermain besar',
    bestFor: 'Journey narrative',
    context: 'Before/after progression',
    example: 'Track record dari user yang upgrade kit'
  },
  {
    category: 'aspirational',
    hook: 'Temen yang punya Littmann, grade OSCE-nya berbeda',
    bestFor: 'Performance correlation (soft claim)',
    context: 'Social proof + outcome link',
    example: 'Anecdotal evidence dari observer'
  },
  {
    category: 'aspirational',
    hook: 'Ini alat yang akan jadi "teman setia" kamu dari preklinik sampai praktek',
    bestFor: 'Long-term companionship',
    context: 'Emotional durability angle',
    example: 'Investment yang sustainable'
  },
  {
    category: 'aspirational',
    hook: 'Perlengkapan seperti senior—dimulai dari keputusan hari ini',
    bestFor: 'Decision-trigger',
    context: 'Now-or-never positioning',
    example: 'Instan leveling-up possible'
  },

  // PROBLEM/FEAR HOOKS (20+)
  {
    category: 'problem',
    hook: 'Kalau kamu masih salah auskultasi bising usus, bisa miss diagnosis serius',
    bestFor: 'Clinical fear + skill gap',
    context: 'Patient safety angle',
    example: 'Appendicitis misdiagnosis scenario'
  },
  {
    category: 'problem',
    hook: 'Tahukan? 80% anak FK pertama kali OSCE panik karena alat nggak siap',
    bestFor: 'Exam anxiety trigger',
    context: 'Statistical fear appeal',
    example: 'Majority struggle narrative'
  },
  {
    category: 'problem',
    hook: 'Stetoskop murah sering bunyi aneh—bisa bikin diagnosis meleset',
    bestFor: 'Quality-reliability link',
    context: 'False negatives risk',
    example: 'Cheap tools fail when it matters'
  },
  {
    category: 'problem',
    hook: 'Pernah nggak alat hilang pas praktek? Bayangin kalau terjadi saat OSCE',
    bestFor: 'Reliability/durability anxiety',
    context: 'Murphy\'s Law scenario',
    example: 'Worst timing possible'
  },
  {
    category: 'problem',
    hook: 'Alat kampus sering tidak steril—risk infeksi tinggi di praktek',
    bestFor: 'Hygiene & safety concern',
    context: 'Infection control implication',
    example: 'Shared tools = contamination risk'
  },
  {
    category: 'problem',
    hook: 'Tensimeter yang nggak akurat = data vital pasien salah',
    bestFor: 'Medical error fear',
    context: 'Patient impact',
    example: 'Wrong vitals = wrong treatment'
  },
  {
    category: 'problem',
    hook: 'Sering lupa tune stetoskop? Ini kesalahan fatal yang sering dilupakan',
    bestFor: 'Common mistake + consequence',
    context: 'Skill error narrative',
    example: 'Simple oversight = big miss'
  },
  {
    category: 'problem',
    hook: 'Kalau pakai alat sembarangan, dosen bisa oper nilai',
    bestFor: 'Grade impact fear',
    context: 'Assessment consequence',
    example: 'Equipment choice = evaluation result'
  },
  {
    category: 'problem',
    hook: 'Alat berkualitas rendah bikin Anda terlihat tidak profesional di skill lab',
    bestFor: 'Image/reputation concern',
    context: 'Peer/teacher judgment',
    example: 'Visible incompetence signal'
  },
  {
    category: 'problem',
    hook: 'Punya alat tapi tidak original? Sensitivitas bisa tidak akurat di OSCE',
    bestFor: 'Counterfeit quality risk',
    context: 'Fake product scenario',
    example: 'Not-as-advertised performance'
  },
  {
    category: 'problem',
    hook: 'Beli alat murah, tapi nggak awet—bulan depan beli lagi',
    bestFor: 'False economy',
    context: 'Repeat cost implication',
    example: 'Cheap becomes expensive longterm'
  },
  {
    category: 'problem',
    hook: 'Tidak punya alat sendiri = tergantung temen, risky pas ujian',
    bestFor: 'Dependency risk',
    context: 'Autonomy anxiety',
    example: 'What if temen sibuk/alat pinjam tidak ready?'
  },
  {
    category: 'problem',
    hook: 'Stetoskop KW sering bunyi berisik—bisa ganggu auskultasi jantung',
    bestFor: 'Acoustic quality issue',
    context: 'Diagnostic accuracy',
    example: 'Noise = misinterpretation'
  },
  {
    category: 'problem',
    hook: 'Praktik dengan alat yang salah = habit yang salah di lapangan nanti',
    bestFor: 'Long-term habit formation fear',
    context: 'Skill muscle-memory',
    example: 'Bad tools create bad habits'
  },
  {
    category: 'problem',
    hook: 'Waktu berkurang kalau harus pinjam-pinjam alat temen',
    bestFor: 'Efficiency & opportunity cost',
    context: 'Productivity loss',
    example: 'Study time wasted on logistics'
  },
  {
    category: 'problem',
    hook: 'Dosen sering lihat kualitas alat—itu reflect profesionalisme Anda',
    bestFor: 'Observation & judgment',
    context: 'Non-verbal competence signal',
    example: 'Tools = professionalism proxy'
  },
  {
    category: 'problem',
    hook: 'Kalau hari H OSCE alat tiba-tiba rusak, Anda panic',
    bestFor: 'Worst-case scenario',
    context: 'High-stakes failure',
    example: 'No backup, no time to fix'
  },
  {
    category: 'problem',
    hook: 'Tidak punya modul, bisa miss insight penting saat praktek',
    bestFor: 'Knowledge gap fear',
    context: 'Learning completeness',
    example: 'Self-learning gaps emerge in practice'
  },
  {
    category: 'problem',
    hook: 'Alat serabutan = confidence berkurang pas dengan pasien real',
    bestFor: 'Confidence collapse',
    context: 'Psychological performance link',
    example: 'Tools affect mindset affect performance'
  },
  {
    category: 'problem',
    hook: 'Pemfis dengan alat yang nggak tepat = data yang biased',
    bestFor: 'Diagnostic validity',
    context: 'Assessment accuracy',
    example: 'Equipment = data quality'
  },

  // BUNDLE VALUE HOOKS (15+)
  {
    category: 'bundle',
    hook: 'Beli Littmann sekarang, gratis modul auskultasi seumur hidup + stethocase',
    bestFor: 'Main promo bundle',
    context: 'Triple value (product + knowledge + accessory)',
    example: 'Everything-in-one package'
  },
  {
    category: 'bundle',
    hook: 'Paket alat lengkap + modul gratis = harga yang lebih hemat 30% dibanding satuan',
    bestFor: 'Value math appeal',
    context: 'Savings quantified',
    example: 'Bundle discount comparison'
  },
  {
    category: 'bundle',
    hook: 'Littmann + modul + konsultasi gratis dari tim Medtools',
    bestFor: 'Support layer added',
    context: 'VIP experience',
    example: 'Post-purchase guidance included'
  },
  {
    category: 'bundle',
    hook: 'Beli sekarang dapat bonus "Survival Guide Koas 2025" + akses eksklusif',
    bestFor: 'Seasonal bonus + exclusivity',
    context: 'Limited-time bonus',
    example: 'Early adopter reward'
  },
  {
    category: 'bundle',
    hook: 'Paket bundling: stetoskop + tensimeter + penlight + modul—harga special',
    bestFor: 'Comprehensive kit',
    context: 'All essentials at once',
    example: 'One-stop solution'
  },
  {
    category: 'bundle',
    hook: 'Gratis ongkir + gratis workshop online buat pembeli paket hari ini',
    bestFor: 'Logistics + education bonus',
    context: 'Remove friction + add value',
    example: 'Convenience + learning'
  },
  {
    category: 'bundle',
    hook: 'Investasi sekali, value selamanya—garansi lifetime + free upgrade modul',
    bestFor: 'Perpetual value positioning',
    context: 'Long-term ROI',
    example: 'Never-ending benefit'
  },
  {
    category: 'bundle',
    hook: 'Bundle awal semester: alat wajib + checklist gratis + diskon 20%',
    bestFor: 'Seasonal timing + checklist help',
    context: 'Seasonal package',
    example: 'Everything needed to start right'
  },
  {
    category: 'bundle',
    hook: 'Beli alat, dapat akses komunitas Medtools + mentoring gratis',
    bestFor: 'Community + expert access',
    context: 'Network benefit',
    example: 'Beyond product = people'
  },
  {
    category: 'bundle',
    hook: 'Paket OSCE-ready: semua alat wajib + tips dari dokter spesialis',
    bestFor: 'Expert-curated kit',
    context: 'Physician-approved',
    example: 'What doctors recommend'
  },
  {
    category: 'bundle',
    hook: 'Littmann + stethocase cantik + modul video—semua dalam satu paket',
    bestFor: 'Aesthetic + utility + knowledge',
    context: 'Holistic package',
    example: 'Beauty meets function meets learning'
  },
  {
    category: 'bundle',
    hook: 'First-timer kit: lengkap dari A–Z, harga starter-friendly',
    bestFor: 'Newbie-friendly bundle',
    context: 'No-guess package',
    example: 'Hand-held for beginners'
  },
  {
    category: 'bundle',
    hook: 'Beli paket, dapat merchandise eksklusif + undian grand prize',
    bestFor: 'Gamification + excitement',
    context: 'Extra fun layer',
    example: 'More than product—experience'
  },
  {
    category: 'bundle',
    hook: 'Bundle koas: armor lengkap dengan garansi claim easy',
    bestFor: 'Coass-specific + risk coverage',
    context: 'Protection promise',
    example: 'Worry-free ownership'
  },
  {
    category: 'bundle',
    hook: 'Gratis konsultasi dengan tim Medtools saat beli paket bundling',
    bestFor: 'Personalized service layer',
    context: 'Concierge touch',
    example: 'Expert guidance included'
  },

  // FOMO/SCARCITY HOOKS (15+)
  {
    category: 'fomo',
    hook: 'Warna navy Littmann sering habis tiap awal semester—pre-order sekarang',
    bestFor: 'Seasonal scarcity',
    context: 'Predictable shortage',
    example: 'Act before peak demand'
  },
  {
    category: 'fomo',
    hook: 'Stok modul auskultasi terbatas, setiap 500 video gratis diambil 1 orang',
    bestFor: 'Gamified scarcity',
    context: 'Chance-based urgency',
    example: 'Lucky-draw angle'
  },
  {
    category: 'fomo',
    hook: 'Promo flash sale 24 jam—harga terendah tahun ini',
    bestFor: 'Time-limited + price-lowest',
    context: 'Never-again timing',
    example: 'Annual low moment'
  },
  {
    category: 'fomo',
    hook: 'Paket diskon ini cuma valid bulan ini, bulan depan harga naik',
    bestFor: 'Deadline urgency',
    context: 'Price-increase warning',
    example: 'Miss now = pay more later'
  },
  {
    category: 'fomo',
    hook: 'Stok emas rose Littmann tinggal 3 unit—berani ambil?',
    bestFor: 'Real-time inventory low',
    context: 'Quantified scarcity',
    example: 'Almost gone'
  },
  {
    category: 'fomo',
    hook: 'Diskon early bird: beli sebelum tanggal 30, hemat hingga Rp500rb',
    bestFor: 'First-mover advantage',
    context: 'Date-specific reward',
    example: 'Limited window'
  },
  {
    category: 'fomo',
    hook: 'Seasonal: menjelang OSCE, harga ini tidak akan repeat',
    bestFor: 'Once-per-year event',
    context: 'Never same price',
    example: 'Timing is now'
  },
  {
    category: 'fomo',
    hook: 'Limited edition: paket bundling edisi Medtools 10th anni—tinggal 50',
    bestFor: 'Collectible + numbered scarcity',
    context: 'Exclusive release',
    example: 'Anniversary moment'
  },
  {
    category: 'fomo',
    hook: 'Ready stock terbatas—kalau habis, tunggu 2 minggu next batch',
    bestFor: 'Restock delay threat',
    context: 'Inconvenience if miss',
    example: 'Gap between batches'
  },
  {
    category: 'fomo',
    hook: 'Harga promo ini cuma valid saat konten ini hot—jangan telat',
    bestFor: 'Viral window',
    context: 'Momentum-based expiry',
    example: 'While buzz is high'
  },
  {
    category: 'fomo',
    hook: 'Temen-temen sudah pesan 100+ unit minggu ini—jangan sampai kehabisan',
    bestFor: 'Social proof + stock running low',
    context: 'Peer buying pressure',
    example: 'Everyone ordering'
  },
  {
    category: 'fomo',
    hook: 'Bonus modul ini hanya untuk 500 pembeli pertama',
    bestFor: 'First-X limit',
    context: 'Hard cap',
    example: 'Numerically bounded'
  },
  {
    category: 'fomo',
    hook: 'Pre-order sekarang sebelum harga naik akhir bulan',
    bestFor: 'Price escalation warning',
    context: 'Inaction consequence',
    example: 'Procrastinate = pay more'
  },
  {
    category: 'fomo',
    hook: 'Cicilan 0% ini terbatas hanya 24 jam—act fast',
    bestFor: 'Financing promo + time-limit',
    context: 'Deal expires',
    example: 'Window closing'
  },
  {
    category: 'fomo',
    hook: 'Stok warna yang kamu mau sering sold out dalam 3 jam—serius',
    bestFor: 'Rapid depletion warning',
    context: 'Speed-of-sell threat',
    example: 'Blink and miss'
  },

  // COMPARISON HOOKS (10+)
  {
    category: 'comparison',
    hook: 'Littmann vs stetoskop lokal—perbedaan sensitivitas hingga 40%',
    bestFor: 'Performance comparison',
    context: 'Quantified difference',
    example: 'Science behind choice'
  },
  {
    category: 'comparison',
    hook: 'Kenapa pilih Littmann, bukan merk lain yang lebih murah?',
    bestFor: 'Value-for-money justification',
    context: 'Price vs quality',
    example: 'Why spend more? Here\'s why.'
  },
  {
    category: 'comparison',
    hook: 'Bedanya auskultasi pakai alat K.W vs original—dengarkan sendiri',
    bestFor: 'Sensory comparison (audio demo)',
    context: 'Let ears decide',
    example: 'Sound quality difference evident'
  },
  {
    category: 'comparison',
    hook: 'Littmann vs Riester—mana yang tahan lama? (kami test 2 tahun)',
    bestFor: 'Durability testing',
    context: 'Long-term performance',
    example: 'Real-world comparison'
  },
  {
    category: 'comparison',
    hook: 'Original vs palsu—ini cara #1 membedakan dari suara',
    bestFor: 'Authentication method',
    context: 'Anti-counterfeit tip',
    example: 'Check before you buy'
  },
  {
    category: 'comparison',
    hook: 'Tensimeter analog vs digital—pro con untuk praktik FK',
    bestFor: 'Type comparison',
    context: 'Use-case analysis',
    example: 'Which is better for you?'
  },
  {
    category: 'comparison',
    hook: 'Beli satuan vs beli paket bundling—perbandingan harga (saved 30%)',
    bestFor: 'Purchase method comparison',
    context: 'Math savings',
    example: 'Bundle wins financially'
  },
  {
    category: 'comparison',
    hook: 'Medtools vs toko alat biasa—bedanya service & modul gratis',
    bestFor: 'Vendor comparison',
    context: 'Beyond product = service',
    example: 'Why shop with us'
  },
  {
    category: 'comparison',
    hook: 'Stetoskop dari tahun lalu vs Littmann terbaru—upgrade worth it?',
    bestFor: 'Model generation comparison',
    context: 'New vs old specs',
    example: 'Is upgrade necessary?'
  },
  {
    category: 'comparison',
    hook: 'Belanja online vs offline—kapan pilih mana untuk alat medis?',
    bestFor: 'Channel comparison',
    context: 'Shopping method choice',
    example: 'Pros/cons of each'
  },

  // MICRO-EDU HOOKS (10+)
  {
    category: 'micro-edu',
    hook: 'Tahu nggak, cek bunyi "klik" saat narik bell—ini cara #1 pastikan Littmann asli',
    bestFor: 'Authentication tip',
    context: 'Practical verification',
    example: 'Quick check method'
  },
  {
    category: 'micro-edu',
    hook: '1 trick bedain Littmann KW vs ori dalam 30 detik',
    bestFor: 'Counterfeit detection',
    context: 'Speed check',
    example: 'Rapid assessment'
  },
  {
    category: 'micro-edu',
    hook: '3 hal yang sering salah saat tune stetoskop—simak 90 detik ini',
    bestFor: 'Common mistakes',
    context: 'Skill correction',
    example: 'Avoid these'
  },
  {
    category: 'micro-edu',
    hook: 'Posisi earpiece stetoskop yang benar = auskultasi lebih jernih 60%',
    bestFor: 'Technique tip + quantified benefit',
    context: 'Practical improvement',
    example: 'Better results guaranteed'
  },
  {
    category: 'micro-edu',
    hook: 'Cara rawat stetoskop biar awet 10 tahun (tips dari dokter senior)',
    bestFor: 'Maintenance guide',
    context: 'Longevity hack',
    example: 'Pro care secrets'
  },
  {
    category: 'micro-edu',
    hook: 'Salah satu kesalahan fatal saat pemfis—kamu pernah lakukan?',
    bestFor: 'Common error + self-check',
    context: 'Skill audit',
    example: 'Relatable mistake'
  },
  {
    category: 'micro-edu',
    hook: 'Ini alasan kenapa stetoskop mahal itu worth it—dengarkan saja',
    bestFor: 'Quality justification',
    context: 'Let sound prove it',
    example: 'Acoustic science'
  },
  {
    category: 'micro-edu',
    hook: 'Modul auskultasi kami: 5 suara jantung yang paling sering di OSCE',
    bestFor: 'Content teaser',
    context: 'High-yield focus',
    example: 'What you need to know'
  },
  {
    category: 'micro-edu',
    hook: 'Checklist alat yang harus ada di tas coass—jangan sampai lupa',
    bestFor: 'Packing guide',
    context: 'Preventive reminder',
    example: 'Never forget anything'
  },
  {
    category: 'micro-edu',
    hook: 'Garansi Littmann vs brand lain—coverage yang berbeda drastis',
    bestFor: 'Warranty comparison',
    context: 'Protection difference',
    example: 'What\'s covered & what\'s not'
  },

  // SOCIAL PROOF HOOKS (10+)
  {
    category: 'social-proof',
    hook: '2000+ mahasiswa FK sudah upgrade ke paket Medtools semester ini',
    bestFor: 'Volume social proof',
    context: 'Scale narrative',
    example: 'Majority choosing us'
  },
  {
    category: 'social-proof',
    hook: 'Rating 4.9 dari 1500+ review di Shopee—dari pembeli asli',
    bestFor: 'Verified review proof',
    context: 'Real customer satisfaction',
    example: 'Transparency of ratings'
  },
  {
    category: 'social-proof',
    hook: 'Dokter spesialis pilih Littmann—alasan mereka penting untuk kamu',
    bestFor: 'Expert endorsement',
    context: 'Authority validation',
    example: 'Doctors know best'
  },
  {
    category: 'social-proof',
    hook: 'Batch coass 2024 mostly punya Littmann dari Medtools—bukan kebetulan',
    bestFor: 'Cohort adoption',
    context: 'Peer trend',
    example: 'Everyone\'s choice'
  },
  {
    category: 'social-proof',
    hook: 'Senior dokter klinik Universitas A bilang: "Paket ini standard dah"',
    bestFor: 'Professional standard-setting',
    context: 'Institutional norm',
    example: 'What top doctors use'
  },
  {
    category: 'social-proof',
    hook: 'Kampus terkemuka di Indonesia standard-nya pakai Littmann',
    bestFor: 'Institutional validation',
    context: 'Top school choice',
    example: 'Elite institutions trust us'
  },
  {
    category: 'social-proof',
    hook: 'Ribuan testimonial dari mahasiswa FK menyebutkan alat ini game-changer',
    bestFor: 'Volume testimonial',
    context: 'User praise density',
    example: 'Repeated positive feedback'
  },
  {
    category: 'social-proof',
    hook: 'Medtools partner resmi untuk supply alat FK di 20+ universitas',
    bestFor: 'Official partnership',
    context: 'Institutional credibility',
    example: 'We\'re the official supplier'
  },
  {
    category: 'social-proof',
    hook: 'Pengajar OSCE merekomendasikan Littmann untuk hasil assessment terbaik',
    bestFor: 'Educator endorsement',
    context: 'Teacher credibility',
    example: 'Professors recommend'
  },
  {
    category: 'social-proof',
    hook: 'Verified buyer dari FK terkemuka: "Worth setiap rupiah yang aku investasiin"',
    bestFor: 'Elite student testimonial',
    context: 'Top performer endorsement',
    example: 'Best students agree'
  }
];

// ============================================
// DATA: 100+ CTA ARSENAL
// ============================================
const ctasData = [
  // DRIVE KLIK (25+)
  { goal: 'Klik', copy: 'Cek link di bio buat paket lengkap & bonus modul', placement: 'Frame akhir + overlay', bestPractice: 'Time: 2-3s before end' },
  { goal: 'Klik', copy: 'Ready di Shopee sekarang—link ada di bio', placement: 'Ending voiceover + text', bestPractice: 'Specific platform call' },
  { goal: 'Klik', copy: 'Langsung beli di website Medtools, link di bio', placement: 'Overlay + voice', bestPractice: 'Direct ownership' },
  { goal: 'Klik', copy: 'Klik link di bio, checkout dalam 2 menit', placement: 'End frame + pop-in', bestPractice: 'Speed reassurance' },
  { goal: 'Klik', copy: 'Stok terbatas, buruan cek link bio sebelum sold out', placement: 'Urgent overlay + voice', bestPractice: 'Scarcity trigger' },
  { goal: 'Klik', copy: 'Harga promo ini cuma valid 24 jam—klik link di bio sekarang', placement: 'Bold overlay + countdown visual', bestPractice: 'Time pressure' },
  { goal: 'Klik', copy: 'Pre-order sekarang di link bio, diskon 25% untuk yang cepat', placement: 'End frame overlay', bestPractice: 'Early-bird framing' },
  { goal: 'Klik', copy: 'Cicilan 0%? Iya! Klik link di bio untuk lihat opsi cicilan', placement: 'Surprising reveal + overlay', bestPractice: 'Objection handling' },
  { goal: 'Klik', copy: 'Link ke paket ini ada di bio, tinggal klik & pesan', placement: 'Simple overlay', bestPractice: 'Low friction' },
  { goal: 'Klik', copy: 'Pengen cicilan? Klik link bio, pilih tenor yang kamu mau', placement: 'Interactive prompt', bestPractice: 'Personalization' },
  { goal: 'Klik', copy: 'Free ongkir + asuransi paket—cek syarat di link bio', placement: 'Detail overlay', bestPractice: 'Added value emphasis' },
  { goal: 'Klik', copy: 'Bundle ini 30% lebih murah kalau beli sekarang—link di bio', placement: 'Math highlight + overlay', bestPractice: 'Savings quantification' },
  { goal: 'Klik', copy: 'Stok warna favorit tinggal sedikit—reservasi di link bio', placement: 'Urgency + action overlay', bestPractice: 'Limited inventory call' },
  { goal: 'Klik', copy: 'Konsultasi gratis dulu sebelum order? Chat link di bio', placement: 'Helpful tone overlay', bestPractice: 'Low-pressure entry' },
  { goal: 'Klik', copy: 'Size chart & warna tersedia—lihat lengkapnya di link bio', placement: 'Reference overlay', bestPractice: 'Information completeness' },
  { goal: 'Klik', copy: 'Tanya soal garansi? FAQ lengkap ada di link bio', placement: 'Helpful prompt overlay', bestPractice: 'Objection prevention' },
  { goal: 'Klik', copy: 'Order hari ini, kirim besok pagi—cek layanan di link bio', placement: 'Speed promise overlay', bestPractice: 'Delivery expectation' },
  { goal: 'Klik', copy: 'Gratis gift wrapping buat pembeli hari ini—pesan di link bio', placement: 'Bonus teaser overlay', bestPractice: 'Value-add' },
  { goal: 'Klik', copy: 'Bisa COD atau transfer? Semua opsi tersedia di link bio', placement: 'Flexibility overlay', bestPractice: 'Payment method variety' },
  { goal: 'Klik', copy: 'Video unboxing ada di YouTube—link di bio', placement: 'Content reference', bestPractice: 'Social proof extension' },
  { goal: 'Klik', copy: 'Testimoni pembeli—scroll feed kami atau klik link bio', placement: 'Social proof direction', bestPractice: 'Multiple proof channels' },
  { goal: 'Klik', copy: 'Comparison chart detail—download PDF di link bio', placement: 'Reference overlay', bestPractice: 'Decision aid' },
  { goal: 'Klik', copy: 'Lanjut ke Tokopedia/Shopee? Link di bio semua ada', placement: 'Multi-platform overlay', bestPractice: 'Channel choice' },
  { goal: 'Klik', copy: 'Member baru dapat diskon tambahan—daftar di link bio', placement: 'Reward overlay', bestPractice: 'Loyalty entry' },
  { goal: 'Klik', copy: 'Flash sale countdown—cek timer di link bio', placement: 'Urgency visual overlay', bestPractice: 'Real-time pressure' },

  // DRIVE SAVE (20+)
  { goal: 'Save', copy: 'Save video ini buat checklist alat sebelum masuk koas', placement: 'Voiceover + caption', bestPractice: 'Practical save reason' },
  { goal: 'Save', copy: 'Save untuk reminder beli pas gajian', placement: 'Caption', bestPractice: 'Timing reminder' },
  { goal: 'Save', copy: 'Bookmark ini buat referensi saat belanja alat', placement: 'Voiceover', bestPractice: 'Reference value' },
  { goal: 'Save', copy: 'Save sebagai shopping list-mu, supaya nggak lupa', placement: 'Interactive caption', bestPractice: 'Functional save' },
  { goal: 'Save', copy: 'Video ini jadi guide buat milih alat yang tepat—save ya', placement: 'Voiceover', bestPractice: 'Decision guide framing' },
  { goal: 'Save', copy: 'Save buat nunjukin ke orang tua saat diskusi budget alat', placement: 'Family-focused caption', bestPractice: 'Social context' },
  { goal: 'Save', copy: 'Simpan dulu, research lebih lanjut, beli pas ready', placement: 'Casual voiceover', bestPractice: 'No-pressure save' },
  { goal: 'Save', copy: 'Save sebagai "alat impian"—target buat bulan depan', placement: 'Aspirational caption', bestPractice: 'Motivation loop' },
  { goal: 'Save', copy: 'Video ini super helpful—save buat dibaca ulang nanti', placement: 'Voiceover', bestPractice: 'Utility emphasis' },
  { goal: 'Save', copy: 'Paket ini planning-ku tahun depan—save dulu', placement: 'Personal planning caption', bestPractice: 'Long-term thinking' },
  { goal: 'Save', copy: 'Save buat dibandingin dengan pilihan lain', placement: 'Comparison framing caption', bestPractice: 'Decision support' },
  { goal: 'Save', copy: 'Reminder penting: save video ini sebelum lupa', placement: 'Urgent voiceover', bestPractice: 'Memory aid' },
  { goal: 'Save', copy: 'Kalau belum bisa beli sekarang, save dulu biar ingat', placement: 'Empathetic caption', bestPractice: 'Later-purchase planning' },
  { goal: 'Save', copy: 'Save untuk dikasih tau temen yang mau beli alat', placement: 'Sharing caption', bestPractice: 'Social sharing loop' },
  { goal: 'Save', copy: 'Isi video ini practical—save sebagai reference guide', placement: 'Voiceover', bestPractice: 'Practical utility' },
  { goal: 'Save', copy: 'Save sebagai bukti, kalau orang tua nanya apa aja yang butuh', placement: 'Family context caption', bestPractice: 'Conversation starter' },
  { goal: 'Save', copy: 'Ulasan lengkap—save buat dibaca santai nanti', placement: 'Leisure-time caption', bestPractice: 'Later consumption' },
  { goal: 'Save', copy: 'Save, share ke grup temen, diskusi bareng di chat', placement: 'Community engagement caption', bestPractice: 'Group decision loop' },
  { goal: 'Save', copy: 'Video comparison—save untuk pilihan lebih informed', placement: 'Decision-quality caption', bestPractice: 'Better judgment' },
  { goal: 'Save', copy: 'Daftar harga & link—save buat convenience saat order', placement: 'Functional caption', bestPractice: 'Friction reduction' },

  // DRIVE FOLLOW (25+)
  { goal: 'Follow', copy: 'Follow @medtools.id buat seri lengkap cara pakai alat & tips OSCE', placement: 'Ending voiceover + bold overlay', bestPractice: 'Series teaser' },
  { goal: 'Follow', copy: 'Besok ada Part 2 tentang rawat alat—follow biar nggak ketinggalan', placement: 'Next-day teaser voiceover', bestPractice: 'FOMO loop' },
  { goal: 'Follow', copy: 'Part 3 coming soon—follow dulu biar dapat notifikasi', placement: 'Series continuation overlay', bestPractice: 'Serialization hook' },
  { goal: 'Follow', copy: 'Follow untuk dapatkan early access promo minggu depan', placement: 'VIP benefit overlay', bestPractice: 'Exclusive incentive' },
  { goal: 'Follow', copy: 'Subscribe ke akun ini buat update stok & diskon terbaru', placement: 'Info value voiceover', bestPractice: 'Practical follow reason' },
  { goal: 'Follow', copy: 'Follow kalau pengin tips OSCE dari dokter spesialis tiap minggu', placement: 'Expert content promise voiceover', bestPractice: 'Expert value' },
  { goal: 'Follow', copy: 'Rutin post tips koas & survival hack—follow jangan sampai ketinggalan', placement: 'Regular content overlay', bestPractice: 'Consistency promise' },
  { goal: 'Follow', copy: 'Follow untuk join komunitas FK yang saling bantu', placement: 'Community benefit voiceover', bestPractice: 'Belonging appeal' },
  { goal: 'Follow', copy: 'Update harga & promo setiap minggu—follow @medtools.id', placement: 'Regular update caption', bestPractice: 'Frequency assurance' },
  { goal: 'Follow', copy: 'Konten edukatif tentang alat & praktek—follow biar nggak terlewat', placement: 'Content type voiceover', bestPractice: 'Relevance promise' },
  { goal: 'Follow', copy: 'Tutorial lengkap akan datang—follow sekarang jangan sampai missed', placement: 'Upcoming content overlay', bestPractice: 'Pre-commitment' },
  { goal: 'Follow', copy: 'Seri 5 bagian dimulai minggu depan—follow untuk notifikasi', placement: 'Series scale overlay', bestPractice: 'Scope communication' },
  { goal: 'Follow', copy: 'Kalau video ini helpful, follow untuk konten sejenis lainnya', placement: 'Satisfaction-triggered voiceover', bestPractice: 'Post-satisfaction hook' },
  { goal: 'Follow', copy: 'Dokumentasi journey pakai alat dari MABA sampai jadi coass—follow aja', placement: 'Story arc voiceover', bestPractice: 'Long narrative' },
  { goal: 'Follow', copy: 'Challenge & giveaway eksklusif follower—follow biar included', placement: 'Exclusive event overlay', bestPractice: 'FOMO + incentive combo' },
  { goal: 'Follow', copy: 'Diskon spesial hanya untuk follower—follow jangan sampai regret', placement: 'Exclusive benefit overlay', bestPractice: 'Scarcity + reward' },
  { goal: 'Follow', copy: 'Live session Q&A setiap Jumat—follow biar alert saat live', placement: 'Regular event voiceover', bestPractice: 'Interactive promise' },
  { goal: 'Follow', copy: 'Member eksklusif dapat kode diskon—follow dulu jadi bagian', placement: 'Membership benefit overlay', bestPractice: 'Status upgrade' },
  { goal: 'Follow', copy: 'Resep sukses OSCE dari dokter senior—follow buat tips series', placement: 'Expert guide voiceover', bestPractice: 'High-value promise' },
  { goal: 'Follow', copy: 'Kolaborasi dengan dokter top universitas—follow buat nonton', placement: 'Collaboration teaser overlay', bestPractice: 'Celebrity draw' },
  { goal: 'Follow', copy: 'Update terbaru soal alat & perubahan harga—follow real-time', placement: 'Real-time info voiceover', bestPractice: 'Timeliness' },
  { goal: 'Follow', copy: 'Monthly giveaway untuk follower—follow jadi eligible', placement: 'Incentive overlay', bestPractice: 'Regular reward' },
  { goal: 'Follow', copy: 'Fitur save jadi lebih mudah kalau follow—follow aja', placement: 'UX benefit voiceover', bestPractice: 'Feature advantage' },
  { goal: 'Follow', copy: 'Story behind alat ini & kisah pembeli—follow untuk update', placement: 'Behind-the-scenes voiceover', bestPractice: 'Narrative depth' },
  { goal: 'Follow', copy: 'Exclusive content hanya di TikTok—follow biar nggak miss', placement: 'Platform exclusivity overlay', bestPractice: 'Platform loyalty' },

  // DRIVE SHARE/TAG (15+)
  { goal: 'Share/Tag', copy: 'Tag temen kamu yang pengen Littmann tapi ragu-ragu', placement: 'Caption call-out', bestPractice: 'Peer pressure positive' },
  { goal: 'Share/Tag', copy: 'Share ke group chat, ayo beli bareng paket bundling', placement: 'Collective action caption', bestPractice: 'Group buying' },
  { goal: 'Share/Tag', copy: 'Tag si teman yang stetoskopnya sering hilang di skill lab', placement: 'Humorous tagging caption', bestPractice: 'Relatable laugh' },
  { goal: 'Share/Tag', copy: 'Bagikan ke temen yang lagi nyari rekomendasi alat', placement: 'Helpful sharing voiceover', bestPractice: 'Information diffusion' },
  { goal: 'Share/Tag', copy: 'Tag coass-mu yang perlu upgrade dari alat kampus', placement: 'Supportive caption', bestPractice: 'Peer recommendation' },
  { goal: 'Share/Tag', copy: 'Share ke ortu, ini daftar alat yang betul-betul perlu dibeli', placement: 'Parental education caption', bestPractice: 'Family conversation starter' },
  { goal: 'Share/Tag', copy: 'Kirim ke temen, "kita beli bareng biar dapat diskon group?"', placement: 'Collaborative suggestion voiceover', bestPractice: 'Group discount' },
  { goal: 'Share/Tag', copy: 'Tag partner praktek kamu—pasti dia juga butuh ini', placement: 'Professional network caption', bestPractice: 'Peer influence' },
  { goal: 'Share/Tag', copy: 'Share di group kelas FK, mungkin ada yang mau beli bareng', placement: 'Class coordination caption', bestPractice: 'Cohort buying' },
  { goal: 'Share/Tag', copy: 'Bagikan link ini ke study group sebagai referensi belanja', placement: 'Resource sharing voiceover', bestPractice: 'Knowledge network' },
  { goal: 'Share/Tag', copy: 'Tag senior kamu—mungkin dia punya referensi lebih', placement: 'Mentorship caption', bestPractice: 'Wisdom seeking' },
  { goal: 'Share/Tag', copy: 'Kirim ke kakak kelas, tanya pengalaman mereka pakai alat ini', placement: 'Experience gathering caption', bestPractice: 'Social proof gathering' },
  { goal: 'Share/Tag', copy: 'Share sebagai "wish list" buat dicek keluarga', placement: 'Family list caption', bestPractice: 'Gift/investment signaling' },
  { goal: 'Share/Tag', copy: 'Tag temen yang punya passion sama di bidang medis', placement: 'Community building caption', bestPractice: 'Niche bonding' },
  { goal: 'Share/Tag', copy: 'Broadcast ke followers kamu—mungkin ada yang tertarik', placement: 'Network amplification voiceover', bestPractice: 'Second-order reach' },

  // DRIVE JOIN COMMUNITY (10+)
  { goal: 'Join Community', copy: 'Join komunitas Medtools buat support system sesama mahasiswa FK', placement: 'Community appeal voiceover', bestPractice: 'Belonging' },
  { goal: 'Join Community', copy: 'Masuk grup member eksklusif—dapat tips & diskon early', placement: 'VIP benefit overlay', bestPractice: 'Insider status' },
  { goal: 'Join Community', copy: 'Bergabung dengan 2000+ FK lain yang sudah member', placement: 'Scale social proof voiceover', bestPractice: 'Crowd mentality' },
  { goal: 'Join Community', copy: 'Join sekarang, dapat welcome pack worth 200rb', placement: 'Joining bonus overlay', bestPractice: 'Immediate value' },
  { goal: 'Join Community', copy: 'Daftar membership, unlock benefit eksklusif', placement: 'Feature promise caption', bestPractice: 'Access unlocking' },
  { goal: 'Join Community', copy: 'Member komunitas dapat akses modul premium gratis', placement: 'Content benefit overlay', bestPractice: 'Knowledge access' },
  { goal: 'Join Community', copy: 'Join untuk akses forum diskusi dengan dokter spesialis', placement: 'Expert access voiceover', bestPractice: 'Expert availability' },
  { goal: 'Join Community', copy: 'Bergabung jadi bagian dari family Medtools—support system besar', placement: 'Family framing voiceover', bestPractice: 'Identity + support' },
  { goal: 'Join Community', copy: 'Member dapat invite ke workshop online & networking events', placement: 'Event access overlay', bestPractice: 'Opportunity creation' },
  { goal: 'Join Community', copy: 'Subscribe ke membership, dapat cashback setiap pembelian', placement: 'Reward program overlay', bestPractice: 'Loyalty incentive' },

  // URGENCY/FOMO CTAs (5+)
  { goal: 'Urgency/FOMO', copy: 'Ini promo last 24 jam—serius tidak akan repeat', placement: 'Bold warning voiceover + countdown', bestPractice: 'Finite window' },
  { goal: 'Urgency/FOMO', copy: 'Harga ini cuma Hari Ini saja—besok naik', placement: 'Date-specific overlay', bestPractice: 'Daily urgency' },
  { goal: 'Urgency/FOMO', copy: 'Jangan sampai penyesal minggu depan saat harga naik', placement: 'Consequence warning voiceover', bestPractice: 'Future regret trigger' },
  { goal: 'Urgency/FOMO', copy: 'Slot terbatas tersisa 5—yang cepat yang dapat', placement: 'Live count overlay', bestPractice: 'Inventory scarcity' },
  { goal: 'Urgency/FOMO', copy: 'Promo ini terbatas kuota 100 unit—tinggal 20 lagi', placement: 'Quota tracking overlay', bestPractice: 'Stock depletion race' }
];

// ============================================
// DATA: TEMPLATES
// ============================================
const templatesData = [
  {
    name: 'Gear Impian + Promo (15-25s)',
    duration: '15–25 detik',
    segments: [
      { time: '0–2s', phase: 'HOOK Aspirasi', direction: 'Visual close-up Littmann di leher koas (pride pose), overlay bold "Miliki Littmann impian FK se-Indonesia..."', voice: 'Soft, aspirational tone' },
      { time: '2–8s', phase: 'VALUE/MICRO-EDU', direction: 'Micro-demo: cek bunyi "klik" saat narik bell, overlay "1 cara bedain asli vs KW"', voice: 'Educational, confident' },
      { time: '8–12s', phase: 'SOCIAL PROOF + BUNDLE', direction: 'Zoom out to paket lengkap: Littmann + modul + stethocase, overlay "+ modul gratis seumur hidup"', voice: 'Value emphasis' },
      { time: '12–15s', phase: 'CTA (Klik/Follow)', direction: 'Bold overlay: "Cek link di bio", gesture pointing at frame, voiceover "Follow untuk tips rawat Littmann"', voice: 'Action-oriented' }
    ],
    linkedHooks: ['Stetoskop impian ribuan FK', '1 trick membedakan Littmann ori vs KW', 'Beli Littmann sekarang, gratis modul auskultasi seumur hidup + stethocase'],
    linkedCTAs: ['Cek link di bio buat paket lengkap & bonus modul', 'Follow untuk dapatkan early access promo minggu depan'],
    scriptExample: 'Lihat yang punya Littmann di skill lab? Sensitivitasnya beda jauh. Ini cara cepat pastikan asli: dengarkan "klik" pas narik bell. Kalau bunyi terang, baru asli. Sekarang Medtools bundle Littmann + modul gratis + stethocase—30% lebih murah dari beli satuan. Cek link di bio, follow buat tips rawat biar awet sampai jadi dokter!',
    proTips: ['1. Hook aspirasi 0–2s MUST be strong (alat aspirasi)', '2. Sound quality of bell-click demo critical (capture clean audio)', '3. Bundle reveal 8–12s should show all 3 items', '4. CTA overlay kontras tinggi, bukan membaca semua text']
  },
  {
    name: 'Littmann 101: Dari Salah Pakai Sampai Pro (20-30s)',
    duration: '20–30 detik',
    segments: [
      { time: '0–3s', phase: 'HOOK Problem/Fear', direction: 'Split screen: salah pakai stetoskop (wrong earpiece angle) vs benar, title "Kesalahan yang bikin diagnosis meleset"', voice: 'Urgent, educational' },
      { time: '3–10s', phase: 'DEMO SALAH vs BENAR', direction: 'Side-by-side demo: 1. earpiece angle salah (sound muffled), 2. earpiece angle benar (sound jernih), overlay text "Posisi earpiece yang benar = auskultasi 60% lebih jernih"', voice: 'Educational, comparative' },
      { time: '10–15s', phase: 'LEARNING VALUE', direction: 'Transisi ke modul: quick montage of auskultasi sounds (heart, lung, bowel), overlay "Modul kami: 5 suara paling penting di OSCE"', voice: 'Knowledge emphasis' },
      { time: '15–20s', phase: 'BUNDLE OFFER', direction: 'Littmann hero shot + modul visual, overlay "Paket Littmann + modul gratis, harga special"', voice: 'Value emphasis' },
      { time: '20–25s', phase: 'CTA (Save/Follow)', direction: 'Bold overlay: "Save video ini buat checklist", "Follow untuk Part 2: cara rawat biar awet"', voice: 'Action + series promise' }
    ],
    linkedHooks: ['Sering lupa tune stetoskop? Ini kesalahan fatal', 'Posisi earpiece stetoskop yang benar = auskultasi lebih jernih 60%', 'Modul auskultasi kami: 5 suara jantung yang paling sering di OSCE'],
    linkedCTAs: ['Save video ini buat checklist alat sebelum masuk koas', 'Follow untuk join komunitas FK yang saling bantu'],
    scriptExample: 'Tahu nggak, posisi earpiece stetoskop yang salah bisa bikin auskultasi jadi muffled? Ini bedanya: earpiece miring = suara nggak jernih, earpiece lurus ke telinga = jernih 60% lebih baik. Mending belajar technique yang benar sekarang daripada pas OSCE. Modul auskultasi kami ada 5 suara jantung paling penting. Beli Littmann sekarang dapat modul gratis selamanya. Save video untuk checklist, follow buat Part 2 tentang cara rawat Littmann biar awet!',
    proTips: ['1. Side-by-side demo MUST have clear audio difference (record clean)', '2. Earpiece angle exaggeration helps (show both extremes)', '3. Learning value section teases modul (don\'t give all 5, just show teaser)', '4. CTA layering: save + follow (dual action)']
  },
  {
    name: 'Bundle Value Reveal (15-20s)',
    duration: '15–20 detik',
    segments: [
      { time: '0–2s', phase: 'HOOK Aspirasi', direction: 'Close-up unboxing moment: hands opening Medtools box, reveal Littmann + stethocase + modul in one shot', voice: 'Excitement, anticipation' },
      { time: '2–8s', phase: 'VALUE STACKING', direction: 'Rapid reveals of each item with price overlay: "Littmann (Rp1.5jt) + Stethocase (Rp300rb) + Modul seumur hidup (priceless)" → "Total value: Rp2jt+" → "Paket Medtools: Rp1.8jt (hemat Rp200rb!)"', voice: 'Math + excitement' },
      { time: '8–13s', phase: 'SOCIAL PROOF', direction: 'Quick montage: testimonial overlay "2000+ FK sudah paket ini", badge "★★★★★ 4.9 rating"', voice: 'Validation, trust' },
      { time: '13–18s', phase: 'SCARCITY + CTA', direction: 'Countdown timer graphic "Flash sale 24 jam", bold overlay "Link di bio, stok terbatas", voiceover urging action', voice: 'Urgency' }
    ],
    linkedHooks: ['Beli Littmann sekarang, gratis modul auskultasi seumur hidup + stethocase', 'Paket alat lengkap + modul gratis = harga yang lebih hemat 30% dibanding satuan', '2000+ mahasiswa FK sudah upgrade ke paket Medtools semester ini'],
    linkedCTAs: ['Stok terbatas, buruan cek link bio sebelum sold out', 'Bundle ini 30% lebih murah kalau beli sekarang—link di bio'],
    scriptExample: 'Unboxing paket Medtools: Littmann 1.5jt, stethocase 300rb, modul seumur hidup—biasanya 2jt lebih. Paket bundling Medtools? Cuma 1.8jt! Hemat 200rb, dapat semua yang kamu butuh. 2000+ FK sudah upgrade semester ini, rating 4.9 bintang. Flash sale 24 jam hari ini—link di bio, stok terbatas, yang cepat yang dapat!',
    proTips: ['1. Unboxing must be smooth & dramatic (ASMR-like)', '2. Price reveals should have visual impact (big text, animations)', '3. Math should be clear & quick (1–2 seconds max)', '4. Social proof + scarcity combo in final 5s is KEY for urgency']
  },
  {
    name: 'Social Proof + Scarcity Combo (20-25s)',
    duration: '20–25 detik',
    segments: [
      { time: '0–2s', phase: 'HOOK Social Proof', direction: 'Real testimonial quote overlay from student: "Paket ini game-changer untuk OSCE saya" + face of student (brief, 1–2s)', voice: 'Authentic, personal' },
      { time: '2–8s', phase: 'SCALE PROOF', direction: 'Montage of multiple testimonials (3–4 quick quotes), counter "2000+ FK joined already this semester", visual progression/growth chart', voice: 'Momentum, scale' },
      { time: '8–12s', phase: 'EXPERT VALIDATION', direction: 'Brief clip or quote: "Dokter spesialis pilih Littmann karena sensitivitasnya terbaik", badge "✓ Recommended by 500+ medical professionals"', voice: 'Authority, credibility' },
      { time: '12–18s', phase: 'SCARCITY REVEAL', direction: 'Inventory visual: "100 paket diskon early-bird" → countdown numbers dropping "99...75...50...20...", text "Tinggal 5 slot!"', voice: 'Urgency increasing' },
      { time: '18–23s', phase: 'FOMO CTA', direction: 'Bold overlay "Harga ini cuma hari ini", link visual "Link di bio", final voiceover "Jangan sampai terlambat"', voice: 'Final push, urgency' }
    ],
    linkedHooks: ['2000+ mahasiswa FK sudah upgrade ke paket Medtools semester ini', 'Rating 4.9 dari 1500+ review di Shopee', 'Dokter spesialis pilih Littmann', 'Harga ini cuma valid saat konten ini hot'],
    linkedCTAs: ['Harga promo ini cuma valid 24 jam—klik link di bio sekarang', 'Stok terbatas, buruan cek link bio sebelum sold out'],
    scriptExample: 'Ini yang dikatakan mahasiswa FK: "Paket Medtools game-changer untuk OSCE saya." Sudah 2000+ FK semester ini upgrade paket ini. Dokter spesialis di rumah sakit pilih Littmann karena akurasi auskultasinya terbaik—500+ medis professionals recommend. Early-bird diskon 25% terbatas 100 paket, tinggal 5 slot. Harga ini cuma hari ini—tidak akan repeat. Link di bio, act now atau penyesal minggu depan!',
    proTips: ['1. Testimonials must be brief & authentic (not scripted-sounding)', '2. Inventory countdown animation is CRITICAL (visual urgency impact huge)', '3. Stack social proof + expert + scarcity (3-layer persuasion)', '4. Final CTA should be commanding, not wimpy']
  },
  {
    name: 'Micro-Edu + Soft Sell (25-35s)',
    duration: '25–35 detik',
    segments: [
      { time: '0–3s', phase: 'HOOK Educational', direction: 'Title card: "Alat yang bandel tahan 10 tahun—ini cara merawatnya", visual: Littmann looking worn vs pristine', voice: 'Helpful, expert' },
      { time: '3–15s', phase: 'EDUCATION (3 TIPS)', direction: 'Quick tutorials: Tip 1 (0–4s) "Jangan tarik tubing keras" + demo, Tip 2 (4–8s) "Bersihkan bell weekly" + demo, Tip 3 (8–11s) "Store di tempat sejuk/kering" + visual', voice: 'Clear, step-by-step' },
      { time: '15–20s', phase: 'AUTHORITY MOMENT', direction: 'Brief expert interview or voiceover: "Dokter senior Medtools: Saya masih pakai Littmann dari 2010, still works like new—karena dirawat dengan benar"', voice: 'Authentic, credible' },
      { time: '20–27s', phase: 'SOFT SELL', direction: 'Transition: "Alat yang dipilih dengan benar + dirawat dengan benar = investment selamanya. Paket bundling Medtools include modul perawatan gratis", visual: paket image', voice: 'Connected, helpful' },
      { time: '27–32s', phase: 'RESOURCE CTA', direction: 'Overlay: "Download free maintenance guide—link di bio", "Follow untuk tips lanjutan", no hard pressure for immediate buy', voice: 'Supportive, educational' }
    ],
    linkedHooks: ['Cara rawat stetoskop biar awet 10 tahun (tips dari dokter senior)', 'Investasi sekali, value selamanya—garansi lifetime + free upgrade modul'],
    linkedCTAs: ['Free ongkir + asuransi paket—cek syarat di link bio', 'Follow kalau pengin tips OSCE dari dokter spesialis tiap minggu'],
    scriptExample: 'Alat yang tahan 10 tahun itu dimulai dari perawatan yang benar. Tip pertama: jangan tarik tubing keras—ini yang sering orang lakukan. Kedua, bersihkan bell setiap minggu dengan kain lembut, hindari alkohol. Ketiga, simpan di tempat sejuk, jangan di loker lembab. Dokter senior kami masih pakai Littmann 2010, masih perfect—karena dirawat dengan benar. Alat bagus + maintenance tepat = investment selamanya. Modul maintenance lengkap ada di paket bundling Medtools. Download guide gratis di link bio, follow untuk tips maintenance lanjutan!',
    proTips: ['1. Education segment (3–15s) must be CLEAR & visual (not just talk)', '2. Expert moment (15–20s) is trust-builder (real quote/face matters)', '3. Soft sell (20–27s) naturally connects learning to product (no hard push)', '4. CTA is resource-first, not buy-first (educational positioning preserved)']
  }
];

// ============================================
// DATA: TEAM ROLES
// ============================================
const rolesData = [
  {
    emoji: '🎬',
    role: 'Creative/On-Camera Talent',
    mission: 'Jadi "kakak senior FK" yang relatable, trusted, dan helpful.',
    tasks: [
      'Deliver opening hook <3s, visual bold, eye contact dengan camera',
      'Every video wajib punya micro-edu snippet sebelum jualan',
      'Show produk bukan cuma verbal; demo gesture di konteks FK/koas',
      'Record square (1:1) + vertical (9:16) untuk TikTok/IG cross-post',
      'Natural delivery, avoid robotic tone—mix formal & santai',
      'Study hook & CTA template, latihan ulang sampai smooth',
      'Prep wardrobe: lab coat / casual profesh (consistent branding)',
      'Be authentic—real personality > perfect production'
    ]
  },
  {
    emoji: '✂️',
    role: 'Video Editor',
    mission: 'Bikin video snackable, eye-catching, retention-optimized.',
    tasks: [
      'Rapid cuts: 0.5–2s per shot, avoid dead air',
      'Overlay CTA bold teks (kontras tinggi, ukuran besar)',
      'Insert 1–2 user testimonial screenshots/comments in-video',
      'Always end dengan CTA overlay + fade (not silence)',
      'Sound design: trending audio (TikTok Creative Center weekly check) + quality Foley',
      'Color grade consistent (Medtools brand aesthetic: teal/blue tones)',
      'Speed ramps + transitions (subtle, no overkill)',
      'Thumbnail optimization: bold text on first frame, high-contrast colors'
    ]
  },
  {
    emoji: '📱',
    role: 'Social Specialist',
    mission: 'Manage posting, engagement, data tracking.',
    tasks: [
      'Post prime-time (weekday 18–22 WIB); sync seasonal moments (awal semester/OSCE)',
      'Batch 2–3 video variations per hook, rotate posting over 2 weeks',
      'Reply SETIAP komentar dalam 24h (personalized, bukan copy-paste)',
      'Track analytics harian: screenshot views, follow, clicks per video',
      'Weekly spreadsheet: KPI tracking, identify patterns (hook type, CTA, duration)',
      'Koordinasi dengan creator untuk konten trending/responsive',
      'Manage pin post rotation: 1 high-follow, 1 high-view, 1 community',
      'Monitor competitor content, spot emerging trends'
    ]
  },
  {
    emoji: '📈',
    role: 'Strategic Lead',
    mission: 'Align TikTok konten dengan sales funnel & promo website.',
    tasks: [
      'Monitor follow–to–click ratio per video; scale format jika >1.5%',
      'A/B test: hook hard-sale vs soft-sale, CTA types, duration (7-day cycle)',
      'Plan campaign monthly (awal semester, OSCE season, flash sale) dengan landing page synergy',
      'Re-pin winning video; rotate based on data',
      'Setup UTM tracking buat link bio (track traffic from TikTok → website)',
      'Review data bulanan: konten mana drive sales, optimize budget/resource',
      'Kolaborasi dengan product team: stock status, promo calendar alignment',
      'Document winning hooks/CTAs → jadi internal SOP'
    ]
  }
];

// ============================================
// DATA: ACTION PLAN
// ============================================
const actionPlanData = [
  { step: 1, title: 'Pilih 1 video sales viral yang proven', detail: 'Saran: Littmann + modul (7569915032167927047) atau bundle comp', timeline: 'Day 1 pagi' },
  { step: 2, title: 'Remake 2 variasi', detail: 'vA: fear/kesalahan hook + hard CTA klik. vB: aspirasi hook + soft CTA follow/serial', timeline: 'Day 1–2' },
  { step: 3, title: 'Draft caption, jadwal tayang, pin post', detail: 'Both ready for posting 19.00 WIB, Day 2–3', timeline: 'Day 2' },
  { step: 4, title: 'Post & monitor 7 hari analitik', detail: 'Track follow, save, click per video; identify winner', timeline: 'Day 3–9' },
  { step: 5, title: 'Compile winning format → jadi serial', detail: 'Doc winning hook + CTA + insights; distribute SOP ke tim untuk batch berikutnya', timeline: 'Day 10–14' }
];

// ============================================
// RENDER FUNCTIONS
// ============================================

// Render Hooks
function renderHooks(filterCategory = 'all') {
  const container = document.getElementById('hooksContainer');
  container.innerHTML = '';
  
  const filteredHooks = filterCategory === 'all' 
    ? hooksData 
    : hooksData.filter(h => h.category === filterCategory);
  
  filteredHooks.forEach(hook => {
    const card = document.createElement('div');
    card.className = 'hook-card';
    card.dataset.category = hook.category;
    
    const badgeClass = `badge-${hook.category}`;
    const categoryName = hook.category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    
    card.innerHTML = `
      <span class="hook-type-badge ${badgeClass}">${categoryName}</span>
      <div class="hook-text">${hook.hook}</div>
      <div class="hook-meta"><strong>Best for:</strong> ${hook.bestFor}</div>
      <div class="hook-meta"><strong>Context:</strong> ${hook.context}</div>
      <div class="hook-details">
        <div class="hook-example"><strong>Example:</strong> ${hook.example}</div>
      </div>
      <button class="copy-btn" data-text="${hook.hook}">📋 Copy Hook</button>
    `;
    
    card.addEventListener('click', (e) => {
      if (!e.target.classList.contains('copy-btn')) {
        card.classList.toggle('expanded');
      }
    });
    
    const copyBtn = card.querySelector('.copy-btn');
    copyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      copyToClipboard(hook.hook, copyBtn);
    });
    
    container.appendChild(card);
  });
}

// Render CTAs
function renderCTAs() {
  const tbody = document.querySelector('#ctaTable tbody');
  tbody.innerHTML = '';
  
  ctasData.forEach(cta => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${cta.goal}</strong></td>
      <td>${cta.copy}</td>
      <td>${cta.placement}</td>
      <td>${cta.bestPractice}</td>
      <td><button class="copy-btn" data-text="${cta.copy}" style="background: var(--teal); color: white; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-weight: 600;">📋 Copy</button></td>
    `;
    
    const copyBtn = row.querySelector('.copy-btn');
    copyBtn.addEventListener('click', () => {
      copyToClipboard(cta.copy, copyBtn);
    });
    
    tbody.appendChild(row);
  });
}

// Render Templates
function renderTemplates() {
  const container = document.getElementById('templatesContainer');
  container.innerHTML = '';
  
  templatesData.forEach(template => {
    const card = document.createElement('div');
    card.className = 'template-card';
    
    let segmentsHTML = template.segments.map(seg => `
      <div class="timeline-segment">
        <div class="timeline-time">${seg.time}</div>
        <div class="timeline-phase">${seg.phase}</div>
        <div style="font-size: 0.95rem; margin-top: 6px;"><strong>Direction:</strong> ${seg.direction}</div>
        <div style="font-size: 0.9rem; margin-top: 4px; opacity: 0.8;"><strong>Voice:</strong> ${seg.voice}</div>
      </div>
    `).join('');
    
    let hooksHTML = template.linkedHooks.map(h => `<li>${h}</li>`).join('');
    let ctasHTML = template.linkedCTAs.map(c => `<li>${c}</li>`).join('');
    let tipsHTML = template.proTips.map(t => `<li>${t}</li>`).join('');
    
    card.innerHTML = `
      <div class="template-header">
        <div class="template-title">${template.name}</div>
        <div class="template-duration">${template.duration}</div>
      </div>
      
      <h4 style="font-size: 1.1rem; margin-bottom: 12px; color: var(--dark-navy);">Timeline Breakdown</h4>
      ${segmentsHTML}
      
      <h4 style="font-size: 1.1rem; margin: 20px 0 12px 0; color: var(--dark-navy);">Linked Hooks</h4>
      <ul style="padding-left: 20px; margin-bottom: 16px;">${hooksHTML}</ul>
      
      <h4 style="font-size: 1.1rem; margin-bottom: 12px; color: var(--dark-navy);">Linked CTAs</h4>
      <ul style="padding-left: 20px; margin-bottom: 16px;">${ctasHTML}</ul>
      
      <h4 style="font-size: 1.1rem; margin-bottom: 12px; color: var(--dark-navy);">Script Example</h4>
      <div style="background: var(--light-blue-1); padding: 16px; border-radius: 8px; margin-bottom: 16px; font-style: italic;">
        ${template.scriptExample}
      </div>
      
      <h4 style="font-size: 1.1rem; margin-bottom: 12px; color: var(--dark-navy);">Pro Tips</h4>
      <ul style="padding-left: 20px;">${tipsHTML}</ul>
    `;
    
    container.appendChild(card);
  });
}

// Render Roles
function renderRoles() {
  const container = document.getElementById('rolesContainer');
  container.innerHTML = '';
  
  rolesData.forEach(role => {
    const card = document.createElement('div');
    card.className = 'role-card';
    
    let tasksHTML = role.tasks.map(task => `
      <div class="role-task">
        <span class="task-check">✓</span>
        <span>${task}</span>
      </div>
    `).join('');
    
    card.innerHTML = `
      <div class="role-header">
        <span>${role.emoji}</span>
        <span>${role.role}</span>
      </div>
      <div class="role-mission">${role.mission}</div>
      ${tasksHTML}
    `;
    
    container.appendChild(card);
  });
}

// Render Action Plan
function renderActionPlan() {
  const container = document.getElementById('actionStepsContainer');
  container.innerHTML = '';
  
  actionPlanData.forEach(action => {
    const step = document.createElement('div');
    step.className = 'action-step';
    
    step.innerHTML = `
      <div class="step-number">${action.step}</div>
      <div class="step-content">
        <h3>${action.title}</h3>
        <div class="step-timeline">📅 ${action.timeline}</div>
        <div style="margin-top: 6px; font-size: 0.95rem; color: var(--text-dark);">${action.detail}</div>
      </div>
    `;
    
    container.appendChild(step);
  });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Copy to Clipboard
function copyToClipboard(text, button) {
  navigator.clipboard.writeText(text).then(() => {
    const originalText = button.textContent;
    button.textContent = '✔ Copied!';
    button.style.background = '#2ecc71';
    setTimeout(() => {
      button.textContent = originalText;
      button.style.background = '';
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy:', err);
    alert('Failed to copy to clipboard');
  });
}

// Search Functionality
function setupSearch() {
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const hookCards = document.querySelectorAll('.hook-card');
    
    hookCards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (text.includes(query)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// Filter Functionality
function setupFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      // Add active to clicked button
      btn.classList.add('active');
      
      const filter = btn.dataset.filter;
      renderHooks(filter);
    });
  });
}

// Navigation
function setupNavigation() {
  const navTabs = document.querySelectorAll('.nav-tab');
  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active from all tabs
      navTabs.forEach(t => t.classList.remove('active'));
      // Add active to clicked tab
      tab.classList.add('active');
      
      // Scroll to section
      const sectionId = tab.dataset.section;
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  
  // Highlight active section on scroll
  window.addEventListener('scroll', () => {
    const sections = ['overview', 'hooks', 'ctas', 'templates', 'implementation', 'roles', 'metrics'];
    let currentSection = '';
    
    sections.forEach(sectionId => {
      const section = document.getElementById(sectionId);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          currentSection = sectionId;
        }
      }
    });
    
    if (currentSection) {
      navTabs.forEach(tab => {
        if (tab.dataset.section === currentSection) {
          navTabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
        }
      });
    }
  });
}

// Footer Buttons
function setupFooterButtons() {
  document.getElementById('shareWhatsApp').addEventListener('click', () => {
    const text = 'Check out this comprehensive Medtools TikTok Content Playbook with 100+ hooks and CTAs!';
    const url = window.location.href;
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
  });
  
  document.getElementById('copyLink').addEventListener('click', () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      const btn = document.getElementById('copyLink');
      btn.textContent = '✔ Link Copied!';
      setTimeout(() => {
        btn.textContent = '🔗 Copy Link';
      }, 2000);
    });
  });
  
  document.getElementById('printPlaybook').addEventListener('click', () => {
    window.print();
  });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Render all content
  renderHooks();
  renderCTAs();
  renderTemplates();
  renderRoles();
  renderActionPlan();
  
  // Setup interactivity
  setupSearch();
  setupFilters();
  setupNavigation();
  setupFooterButtons();
  
  console.log('🚀 Medtools TikTok Content Playbook loaded successfully!');
  console.log(`✅ ${hooksData.length} hooks loaded`);
  console.log(`✅ ${ctasData.length} CTAs loaded`);
});

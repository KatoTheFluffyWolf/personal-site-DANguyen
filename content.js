// Edit this file to update the website. No layout changes are needed.
// Empty URLs are intentionally disabled until you provide the real information.
const SITE = {
  name: { en: 'Duy Anh Nguyen', vi: 'Nguyễn Duy Anh' },
  photo: 'assets/profile.jpg', // e.g. 'assets/profile.jpg'
  role: { en: 'Undergraduate Student @ University of Greenwich (Vietnam)', vi: 'Đại học Greenwich (Việt Nam)' },
  bio: {
    en: 'I am an undergraduate student pursuing a degree in Computing at University of Greenwich (UK) through a transnational education program with FPT university delivered in Vietnam, my specialisation is Natural Language Processing.',
    vi: 'Mình là cựu học sinh D2K10 trường THPT Thực Hành Sư Phạm, hiện là sinh viên ngành Computing tại Đại học Greenwich (Việt Nam), chuyên môn của mình là Xử lý ngôn ngữ tự nhiên (NLP), thuộc mảng trí tuệ nhân tạo. Cho đến nay, mình đã có 2 bài báo khoa học được xuất bản trong lĩnh vực này. Ngoài ra trước đó mình từng nhận học bổng GRE Talent 2024 (50% học phí), trị giá 267 triệu đồng, và đạt giải Quán quân Promptkathon 2025 của Greenwich Việt Nam cơ sở Cần Thơ. Mình từng có IELTS 8.0 lúc còn học ở THSP, nhưng mà nó hết hạn rùi.'
  },
  // Set enabled to false after the talk to hide this section.
  talk: {
    enabled: true,
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfe3ktkZBJ6rX9-9qlTO2zneJow-VDMb2bhSEJhOEz11CC8Mw/viewform?usp=dialog', // Paste your public Google Form response link here.
    heading: { en: 'Upcoming Talk & Q&A', vi: 'Dành cho các bạn học sinh THSP' },
    description: {
      en: 'I have been invited back to my former high school for an upcoming talk. If you are a student attending the session, feel free to submit your questions in advance. This will help me prepare and make our discussion more useful to you.',
      vi: 'Sắp tới mình hân hạnh được cô Dẹn mời về trường THPT Thực Hành Sư Phạm để có một vài chia sẻ với các bạn. Nếu bạn là học sinh lớp cô Dẹn, vui lòng gửi trước câu hỏi của bạn để mình có thể chuẩn bị trước và trả lời một cách chu đáo nhất. Còn nếu không thì thôi hihi. '
    },
    button: { en: 'Submit a question', vi: 'Gửi câu hỏi' },
    pendingNote: { en: '', vi: '' },
    activeNote: { en: '', vi: '' }
  },
  publications: [
    {
      title: 'Does Continued Pretraining on a Learner Corpus Improve Automated Essay Scoring on English Proficiency Tests? Evidence from EFCAMDAT',
      authors: 'Duy Anh Nguyen',
      venue: 'Findings of the Association for Computational Linguistics: IJCNLP-AACL 2026',
      description: { en: 'Investigates whether continued pretraining on a learner corpus benefits automated essay scoring, and whether it benefits transfer learning across different English proficiency tests.', vi: 'Nghiên cứu liệu tiếp tục tiền huấn luyện trên ngữ liệu người học có giúp cải thiện hiệu quả mô hình chấm điểm bài luận tự động hay không, và khả năng học chuyển giao trên dữ liệu từ các kỳ thi tiếng Anh khác nhau của mô hình được tiếp tục tiền huấn luyện.' },
      links: [ { label: { en: 'Paper (PDF)', vi: 'Bài báo (PDF)' }, url: 'https://aclanthology.org/2026.findings-aacl.24.pdf' }, { label: 'URL', url: 'https://aclanthology.org/2026.findings-aacl.24/' }, { label: 'arXiv', url: 'https://arxiv.org/abs/2605.25924' } ]
    },
    {
      title: 'Predicting PHQ-9 Depression Scores from Free-Text Responses Using a Hybrid SBERT and Bi-LSTM Architecture',
      authors: 'Duy Anh Nguyen, Trung-Hau Nguyen, Hoang-Khoa Trinh',
      venue: 'Vietnam Journal of Computer Science, 2026',
      description: { en: 'Explores the prediction of PHQ-9 questionnaire scores from free-text responses using a hybrid neural architecture.', vi: 'Nghiên cứu dự đoán điểm PHQ-9 trong chẩn đoán trầm cảm từ câu trả lời bằng văn bản tự do thay vì trắc nghiệm. Sử dụng kết hợp giữa SentenceBERT và Bi-LSTM.' },
      links: [ { label: { en: 'Paper (PDF)', vi: 'Bài báo (PDF)' }, url: 'https://www.worldscientific.com/doi/epdf/10.1142/S2196888826400038' }, { label: 'URL', url: 'https://doi.org/10.1142/S2196888826400038' } ]
    },
    {
      title: 'Error-Supervised Synthetic Learner Writing for Automated Essay Scoring',
      authors: 'Duy Anh Nguyen',
      venue: 'arXiv preprint arXiv:2605.25924, 2026',
      description: { en: 'We don\'t talk about this one....', vi: 'Bài này vừa bị reviewer dập tan nát...' },
      links: [ { label: { en: 'arXiv', vi: 'arXiv' }, url: 'https://arxiv.org/abs/2605.25924' } ]
    }
  ],
  education: [
    { title: { en: 'BSc (Hons) Computing', vi: 'Cử nhân ngành Computing' }, detail: { en: 'University of Greenwich · Expected graduation: 2027', vi: 'Đại học Greenwich · Dự kiến tốt nghiệp: 2027' } }
  ],
  achievements: [
    { en: 'GRE Talent Scholarship 2024 (50% tuition)', vi: 'Học bổng GRE Talent 2024 (50% Học phí). Trị giá 267 triệu đồng.' },
    { en: 'Best Student Award Summer 2025 (Greenwich Vietnam - Can Tho Campus)', vi: 'Giải thưởng Best Student kỳ Summer 2025 (Greenwich Việt Nam - Cơ sở Cần Thơ)' },
    { en: 'Top 3 Computing Student Award Fall 2024 & Summer 2025 (Greenwich Vietnam - Can Tho Campus)', vi: 'Giải thưởng Top 3 Student ngành Computing kỳ Fall 2024 & Summer 2025 (Greenwich Việt Nam - Cơ sở Cần Thơ)' },
    { en: '1st Place - Greenwich Vietnam Promptkathon 2025 (Can Tho Campus)', vi: 'Quán Quân Promptkathon 2025 - Greenwich Việt Nam, cơ sở Cần Thơ' },
    { en: 'IELTS Academic — Overall 8.0', vi: 'IELTS 8.0' },
  ],
  // Replace the sample paths and captions with your own photographs.
  // Set enabled to false to hide the gallery until it is ready to publish.
  gallery: {
    enabled: true,
    heading: { en: 'Memorable Moments', vi: 'Một vài khoảnh khắc đáng nhớ' },
    description: {
      en: 'This is a gallery of memorable moments in my life, from achievements, academic events, to silly moments XD. How boring life would be if you only focus on work and never have fun! I hope you enjoy this glimpse into my life.',
      vi: 'Đây là một số khoảnh khắc đáng nhớ trong cuộc đời của mình từ cấp 3 đến đại học. Mình hi vọng những bức ảnh này sẽ giúp các bạn hiểu hơn về mình. Nhìn mình vậy thôi chứ mình dui lắm hihi.'
    },
    photos: [
      { src: 'assets/gallery/Best_student.jpg', caption: { en: 'Best Student Award', vi: 'Nhận giải Best Student Summer 2025' }, alt: { en: 'Best Student Award', vi: 'Nhận giải Best Student Summer 2025' } },
      { src: 'assets/gallery/promptkathon.jpg', caption: { en: 'Promptkathon 2025', vi: 'Vô địch Promptkathon 2025' }, alt: { en: 'Promptkathon 2025', vi: 'Vô địch Promptkathon 2025' } },
      { src: 'assets/gallery/FETC.jpg', caption: { en: 'FETC 2025 Conference', vi: 'Tham dự hội thảo FETC 2025' }, alt: { en: 'FETC 2025 Conference', vi: 'Hội thảo FETC 2025' } },
      { src: 'assets/gallery/GRE_Talent.jpg', caption: { en: 'GRE Talent Scholarship', vi: 'Học bổng GRE Talent 2024 ft. Cô Dẹn' }, alt: { en: 'GRE Talent Scholarship', vi: 'Học bổng GRE Talent 2024' } },
      { src: 'assets/gallery/Kiyeu.jpg', caption: { en: 'Graduation Photoshoot', vi: 'Chụp hình tốt nghiệp với D2K10' }, alt: { en: 'Graduation Photoshoot', vi: 'Kỉ yếu tốt nghiệp' } },
      { src: 'assets/gallery/rung_chuong_vang.jpg', caption: { en: 'High School Competition that I kinda don\'t know how to translate to english lol', vi: 'Rung Chuông Vàng THSP' }, alt: { en: 'High School competition that i kinda don\'t know how to translate to english lol', vi: 'Rung Chuông Vàng THSP' } },
      { src: 'assets/gallery/scarf.jpg', caption: { en: 'Don\'t ask', vi: 'Đừng hỏi' }, alt: { en: 'Me with scarf', vi: 'Tui và cái khăn choàng' } },
      
    ]
  },
  contacts: [
    { label: { en: 'Curriculum Vitae (PDF)', vi: 'CV (PDF)' }, url: '', icon: 'document' },
    { label: 'Email', url: 'na6367q@gre.ac.uk' },
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=f5qsSbwAAAAJ&hl=en' },
    { label: 'ORCID', url: 'https://orcid.org/my-orcid?orcid=0009-0003-1599-2188' },
    { label: 'GitHub', url: 'https://github.com/KatoTheFluffyWolf' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/duy-anh-nguyen-b829aa2b9/' },
    { label: 'ACL Anthology', url: 'https://aclanthology.org/people/duy-anh-nguyen/' }
  ]
};
const TEXT = {
  en: { overview: 'Overview', publications: 'Publications', achievements: 'Other Achievements', affiliation: 'Affiliation', contact: 'Contact', photo: 'Profile photo', missing: 'Not added yet', contactNote: 'Additional contact links will be added soon.', footer: 'Homepage' },
  vi: { overview: 'Giới thiệu', publications: 'Nghiên cứu khoa học', achievements: 'Thành tích khác', affiliation: 'Học Vấn', contact: 'Liên hệ', photo: 'Ảnh chân dung', missing: 'Chưa được thêm', contactNote: 'Các thông tin liên hệ khác sẽ được cập nhật.', footer: 'Trang cá nhân' }
};

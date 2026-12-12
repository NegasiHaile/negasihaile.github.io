export const publications = [
  {
    id: 6,
    title: (
      <>
        <b>Horn-ASR:</b> A Spontaneous-Speech Evaluation Benchmark for
        Languages of the Horn of Africa
      </>
    ),
    abstract: (
      <>
        Evaluation datasets for multilingual automatic speech recognition (ASR)
        on African languages are constructed in ways that diverge from the
        spontaneous speech these systems will transcribe in use: translated
        sentences read aloud by fewer than ten speakers per language, held-out
        splits of single-speaker Bible recordings, or image-prompted
        elicitation. FLEURS, the most widely used of these benchmarks, covers
        three languages of the Horn of Africa. For each of them, our audit finds
        that every split contains only one gender, 3 to 7 speakers per
        language, and every development speaker also in the test split. We
        introduce Horn-ASR, an evaluation benchmark of naturally-occurring
        spontaneous speech (broadcasts and interviews recorded for a public
        audience) for more realistic evaluation of Amharic, Oromo, Somali, and
        Tigrinya, languages spoken by more than 100 million people. It consists
        of 1,000 curated segments per language (15.43 h in total) from 1,710
        publicly available interviews, balanced for gender and diverse across
        dialect and topical domain. We evaluate six multilingual ASR systems
        from three providers under a single evaluation protocol. Horn-ASR is
        harder than FLEURS and far from saturated: the best word error rate
        (WER) on any language is 0.275, and where a system is scored on the same
        language in both benchmarks, its WER is on average 0.16 higher on
        Horn-ASR. It supports disaggregated evaluation by gender and dialect,
        which single-gender read-speech datasets cannot, and reveals significant
        gender gaps in every language as well as dialect gaps of up to 0.22 WER
        that favor the dominant variety. An inter-annotator agreement study
        measures the reliability of the reference transcripts and labels. We
        release the transcripts, labels, and guidelines (CC BY-SA 4.0), the
        audio (under terms of use), the curation methodology, and all system
        outputs and scoring code.
      </>
    ),
    // authors: "", // add once the paper is de-anonymized
    summary:
      "A benchmark of spontaneous broadcast and interview speech for Amharic, Oromo, Somali, and Tigrinya: 1,000 segments per language, balanced for gender and diverse across dialects. Six multilingual ASR systems score worse than on FLEURS (best WER 0.275), with gender gaps in every language and dialect gaps of up to 0.22 WER.",
    conference: `ICLR`,
    status: "Under Review",
    start_at: "",
    end_at: "",
    publication_date: `2027`,
    paper_link: "https://openreview.net/forum?id=6Uw4rxNI0Z",
    other_links: [],
    pinned: true,
    pinned_order: 1, // position in the home page Selected Publications
  },
  {
    id: 5,
    title: (
      <>
        Afri-MCQA: Multimodal Cultural Question Answering for African Languages
      </>
    ),
    abstract: (
      <>
        Africa is home to over one-third of the world&apos;s languages, yet remains underrepresented in AI research. We introduce Afri-MCQA, the first Multilingual Cultural Question-Answering benchmark covering 7.5k Q&A pairs across 15 African languages from 12 countries. The benchmark offers parallel English-African language Q&A pairs across text and speech modalities and was entirely created by native speakers. Benchmarking large language models (LLMs) on Afri-MCQA shows that open-weight models perform poorly across evaluated cultures, with near-zero accuracy on open-ended VQA when queried in native language or speech. To evaluate linguistic competence, we include control experiments meant to assess this specific aspect separate from cultural knowledge, and we observe significant performance gaps between native languages and English for both text and speech. These findings underscore the need for speech-first approaches, culturally grounded pretraining, and cross-lingual cultural transfer.
      </>
    ),
    authors:
      "Atnafu Lambebo Tonja, Srija Anand, Emilio Villa-Cueva, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Muhidin A. Mohamed, Debela Desalegn Yadeta, Negasi Haile Abadi, Abigail Oppong, Nnaemeka Casmir Obiefuna, Idris Abdulmumin, Naome A Etori, Eric Peter Wairagala, Kanda Patrick Tshinu, Imanigirimbabazi Emmanuel, Gabofetswe Malema, Alham Fikri Aji, David Ifeoluwa Adelani, and Thamar Solorio",
    summary:
      "The first multilingual cultural question-answering benchmark for African languages: 7.5k Q&A pairs across 15 languages from 12 countries, in text and speech, created by native speakers. Open-weight LLMs perform poorly, with near-zero accuracy on open-ended visual questions asked in native languages or speech.",
    conference: `ACL`,
    status: "Published",
    start_at: "2025",
    end_at: "2026",
    publication_date: `2026`,
    paper_link: "https://arxiv.org/abs/2601.05699",
    other_links: [
      {
        id: 1,
        title: "Dataset",
        link: "https://huggingface.co/datasets/Atnafu/Afri-MCQA",
      },
    ],
    pinned: true,
    pinned_order: 3, // position in the home page Selected Publications
  },
  {
    id: 3,
    title: (
      <>
        Viability of Machine Translation for Healthcare in Low-Resourced
        Languages
      </>
    ),
    abstract: (
      <>
        In this work, we analyze the performance of publicly available Machine
        Translation tools for errors in medical translation and test two pre and
        post-translation interventions for their effectiveness in reducing
        clinical harm. We focus on two low resourced languages: Amharic and
        Tigrinya.
        <br /> <br />
        We find that MT errors for healthcare most commonly happen when the
        source sentence includes: medical terminology, synonyms, figurative
        language, and descriptions of medical procedures. We find that pre and
        post-translation interventions are not effective in reducing clinical
        harm if the base translation model performs poorly.
      </>
    ),
    authors:
      "Hellina Hailu Nigatu, Nikita Mehandru, Negasi Haile Abadi, Blen Gebremeskel, Ahmed Alaa, and Monojit Choudhury",
    summary:
      "An analysis of the errors public machine translation tools make on medical text in Amharic and Tigrinya. Errors cluster around medical terminology, synonyms, figurative language, and descriptions of procedures, and pre- and post-translation interventions do not reduce clinical harm when the base model performs poorly.",
    conference: `EMNLP`,
    status: "Published",
    start_at: "2024",
    end_at: "2025",
    publication_date: `2025`,
    paper_link: "https://aclanthology.org/2025.emnlp-main.535/",
    other_links: [],
    pinned: true,
    pinned_order: 2, // position in the home page Selected Publications
  },
  {
    id: 2,
    title: (
      <>
        <b>Afro Chest X-ray:</b> Chest X-ray Imaging Dataset for Multiple
        Cardio-respiratory Diseases in Ethiopia
      </>
    ),
    abstract: (
      <>
        The Chest X-ray Imaging Dataset for Multiple Cardio-respiratory Diseases
        in Ethiopia (Afro Chest X-ray for short) is a project funded by the
        LacunaFund whose aim is to close the gap in health disparities by
        fostering interdisciplinary collaborations that create, expand, or
        aggregate labeled training and evaluation datasets.
        <br /> <br />
        Cardio-respiratory diseases (cardiovascular and respiratory diseases)
        are recognized as serious, worldwide public health concerns that have
        remained among the leading causes of death globally. There are not many
        publicly available datasets from Africa making it difficult to determine
        whether tools and techniques developed in other geographies are as
        effective in our context. In this project, we propose to create a
        labeled chest X-ray dataset for multiple cardio respiratory diseases in
        Ethiopia. We will publish the dataset as open source. We believe this
        dataset will stimulate researchers and practitioners in Africa and
        beyond to push the limits of current methods to adapt them to the
        African context and build assistive technologies that could empower the
        scarce radiologists.
      </>
    ),
    conference: ``,
    status: "Paper Writing",
    start_at: "2022",
    end_at: "2024",
    publication_date: `2025`,
    paper_link: "https://github.com/asmelashteka/Afro-Chest-X-ray",
    other_links: [],
    pinned: false,
  },
  {
    id: 4,
    title: (
      <>
        <b>A Case Against Implicit Standards:</b> Homophone Normalization in
        Machine Translation for Languages that use the Ge’ez Script
      </>
    ),
    abstract: (
      <>
        In this paper, we experiment with monolingual training and cross-lingual
        transfer to understand the impacts of normalization on languages that
        use the Geez script. We then propose a post-inference intervention in
        which normalization is applied to model predictions instead of training
        data.
        <br /> <br />
      </>
    ),
    authors:
      "Hellina Hailu Nigatu, Atnafu Lambebo Tonja, Henok Biadglign Ademtew, Hizkiel Mitiku Alemayehu, Negasi Haile Abadi, Tadesse Destaw Belay, and Seid Muhie Yimam",
    summary:
      "A study of how homophone normalization affects machine translation for languages written in the Ge’ez script, using monolingual training and cross-lingual transfer. It proposes applying normalization to model predictions after inference instead of to the training data.",
    conference: `EMNLP`,
    status: "Published",
    start_at: "2022",
    end_at: "2024",
    publication_date: `2025`,
    paper_link: "https://arxiv.org/abs/2507.15142",
    other_links: [],
    pinned: false,
  },
  {
    id: 1,
    title: (
      <>
        <b>ProverbEval:</b> Exploring LLM Evaluation Challenges for Low-resource
        Language Understanding
      </>
    ),
    abstract: (
      <>
        With the rapid development of evaluation datasets to assess LLMs
        understanding across a wide range of subjects and domains, identifying a
        suitable language understanding benchmark has become increasingly
        challenging. In this work, we explore LLM evaluation challenges for
        low-resource language understanding and introduce ProverbEval, LLM
        evaluation benchmark for low-resource languages based on proverbs to
        focus on low-resource language understanding in culture-specific
        scenarios. We benchmark various LLMs and explore factors that create
        variability in the benchmarking process. We observed performance
        variances of up to 50%, depending on the order in which answer choices
        were presented in multiple-choice tasks. Native language proverb
        descriptions significantly improve tasks such as proverb generation,
        contributing to improved outcomes. Additionally, monolingual evaluations
        consistently outperformed their cross-lingual counterparts. We argue
        special attention must be given to the order of choices, choice of
        prompt language, task variability, and generation tasks when creating
        LLM evaluation benchmarks.
      </>
    ),
    authors:
      "Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Yonas Chanie, Bontu Fufa Balcha, Negasi Haile Abadi, Henok Biadglign Ademtew, Mulubrhan Abebe Nerea, Debela Desalegn Yadeta, Derartu Dagne Geremew, Assefa Atsbiha tesfau, Philipp Slusallek, Thamar Solorio, and Dietrich Klakow",
    summary:
      "A proverb-based benchmark for evaluating how well LLMs understand low-resource languages in culture-specific scenarios. Scores vary by up to 50% depending only on the order of answer choices, and monolingual evaluations consistently outperform cross-lingual ones.",
    conference: `Findings of NAACL`,
    status: "Published",
    start_at: "2024",
    end_at: "2024",
    publication_date: `2025`,
    paper_link: "https://arxiv.org/abs/2411.05049",
    other_links: [],
    pinned: true,
    pinned_order: 4, // position in the home page Selected Publications
  },
  {
    id: 0,
    title: (
      <>
        Error Analysis of Tigrinya-English Machine Translation Systems
      </>
    ),
    abstract: (
      <>
        <b>Machine translation (MT)</b> is an important language technology that
        can democratize access to information. In recent years, we have seen
        some progress in the development and deployment in production of MT
        systems for a handful of African languages. Evaluating the quality of
        such systems is fundamental to accelerating progress in this area.
        Tigrinya is a language that is spoken by more than 10 million native
        speakers mainly in Tigray, Ethiopia and Eritrea. In this work, we
        evaluated the current status of state-of-the-art MT systems that support
        the translation of Tigrinya to and from English: Google translate,
        Microsoft translator, and Lesan. We systematically collected a dataset
        for evaluating Tigrinya MT systems across four domains: Arts and
        Culture, Business and Economics, Politics as well as Science and
        Technology. The dataset contains snippets from 806 articles gathered
        from diverse sources. We performed an in-depth analysis of the errors
        current systems make using MQM-DQF standard error typology. We found
        that Mistranslation and Omission are the most frequent translation
        issues. We believe this work gives a methodology for evaluating other
        machine translation systems for low resource languages and we provide
        practical suggestions to improve current{" "}
        <b> Tigrinya - English MT systems</b>.
      </>
    ),
    authors: "Negasi Haile Abadi, Nuredin Ali Abdelkadir, and Asmelash Teka Hadgu",
    summary:
      "An evaluation of Google Translate, Microsoft Translator, and Lesan for Tigrinya–English translation on a new dataset of 806 articles across four domains. Using the MQM-DQF error typology, mistranslation and omission are the most frequent errors.",
    conference: `AfricaNLP Workshop @ ICLR`,
    status: "Published",
    start_at: "",
    end_at: "",
    publication_date: `2023`,
    paper_link: "https://openreview.net/pdf?id=BQVqNyzCxx",
    other_links: [
      {
        id: 1,
        title: "Dataset",
        link: "https://github.com/NegasiHaile/DS-Ti-En-MT-evaluation",
      },
    ],
    pinned: true,
    pinned_order: 5, // position in the home page Selected Publications
  },
];

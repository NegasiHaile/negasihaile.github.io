import {
  AGP_1,
  AGP_3,
  AGP_6,
  // DiabetesInter_2,
  // DiabetesInter_4,
  // DiabetesInter_5,
  // DiabetesInter_6,
  // DiabetesInter_7,
  // DiabetesInter_9,
  // DiabetesInter_10,
  // DiabetesInter_11,
  // DiabetesInter_13,
  // DiabetesInter_14,
  Afro_CXR_1,
  Afro_CXR_2,
  Afro_CXR_3,
  Afro_CXR_4,
  Afro_CXR_5,
  Afro_CXR_6,
  HornChat_1,
  HornChat_2,
} from "../utils/images";

export const projects = [
  // "Continues Glucose Monitoring (CGM)"

  // ELENA AI
  {
    id: 11,
    category: "Research Platform",
    sub_category: "Evaluation",
    title: "ELENA AI",
    description: (
      <>
        ELENA AI measures how well AI works for African languages, judged by
        the people who speak them. It is a blind, human evaluation arena and
        leaderboard for three tasks: <b>machine translation (MT)</b>,{" "}
        <b>speech recognition (ASR)</b> and <b>speech synthesis (TTS)</b>.
        <br />
        <br />
        A round works like this. The evaluator types text, records or uploads
        audio, or picks a built-in sample. Two or three open models are chosen
        at random and their outputs appear anonymously as Model A, B and C.
        The evaluator ranks them, gives each a 1–5 score and picks the domain.
        Only after submitting are the model names revealed.
        <br />
        <br />
        Each ranking is counted as pairwise results between the outputs and
        scored with Elo (start 1000, K=16). The leaderboard shows rating,
        average score, win rate, first-place count, votes and license, and can
        be filtered by task, source and target language, and 13 domains:
        General, Health, Education, Agriculture, Sport, Culture, News,
        Politics, Tech, Legal, Construction, Business and Environment. Models
        with fewer than five votes in a view stay provisional and unranked.
        <br />
        <br />
        Every round also leaves a graded example (input, anonymous outputs,
        ranking, scores and domain), so the votes build an evaluation
        benchmark grounded in native-speaker judgement. A private
        benchmarking service is planned alongside it: held-out test sets that
        are never published, so they cannot leak into training data.
        <br />
        <br />
        The site is currently a static demo: model outputs are placeholders,
        and votes and the leaderboard are saved only in the visitor’s browser.
      </>
    ),
    pinned: true,
    highlight: true, // shown in the home page Engineering section
    summary:
      "A blind, human evaluation arena and leaderboard for machine translation, speech recognition and speech synthesis in African languages, where native speakers rank anonymous outputs from open models.",
    keywords: [
      "African languages evaluation",
      "machine translation leaderboard",
      "human evaluation",
      "speech recognition benchmark",
      "text to speech evaluation",
      "Elo rating",
      "NLLB-200",
    ],
    figures_heading: "The arena",
    figures: [
      {
        src: "/images/elena-ai-mt.png",
        title: "Blind translation round",
        caption:
          "The first sample prompt, a health instruction about taking antibiotics for pneumonia, translated from English into Tigrinya. Three randomly chosen models answer anonymously as Model A, B and C. Here the evaluator has moved Model C to the top with 4 stars, put Model A second with 2 stars and Model B last with 2 stars, with the Health domain selected. Model names stay hidden until the evaluation is submitted.",
        alt: "ELENA AI translation round: an English health instruction about taking amoxicillin for pneumonia, three anonymous Tigrinya translations ranked Model C first with 4 stars, Model A second with 2 stars and Model B last with 2 stars, with the Health domain selected",
        width: 2480,
        height: 1546,
      },
      {
        src: "/images/elena-ai-leaderboard.png",
        section: "The ELENA",
        title: "Leaderboard",
        caption:
          "Votes become pairwise results scored with Elo. The table lists each model’s rating, average score, win rate, first-place count, votes and license, and can be filtered by task, language pair and domain. The first models are NLLB-200 (600M, 1.3B and 3.3B) and M2M100 from Meta, and MADLAD-400 MT from Google, all still provisional.",
        alt: "ELENA AI translation leaderboard listing NLLB-200 Distilled 600M, NLLB-200 Distilled 1.3B, NLLB-200 3.3B, M2M100 1.2B and MADLAD-400 MT 3B with rating, average score, win rate, votes and license columns",
        width: 2400,
        height: 1470,
      },
    ],
    topics: ["Human eval", "MT", "ASR", "TTS", "Elo"],
    demo: "https://negasihaile.github.io/elena-ai/mt/",
    git: "https://github.com/NegasiHaile/elena-ai",
    status: "In Progress",
    start_at: "2026-12",
    end_at: "",
    images: [],
  },

  // Afro Chest X-ray
  {
    id: 3,
    category: "Data Science", // Web, Mobile, Data, Machine Learning,
    sub_category: "Health", // Health, E-commerce, Real Estate
    title: "AfroCXR: Afro Chest X-ray",
    description: (
      <>
        The Chest X-ray Imaging Dataset for Multiple Cardio-respiratory Diseases
        in Ethiopia (Afro Chest X-ray for short) is a project funded by the
        LacunaFund whose aim is to close the gap in health disparities by
        fostering interdisciplinary collaborations that create, expand, or
        aggregate labeled training and evaluation datasets.
        <br />
        <br />
        Significant progress has been made in publicly available chest X-ray
        datasets for machine learning applications. However, most existing
        datasets are collected from limited regions, often excluding African
        representation.
        <br />
        <br />
        To address this gap, we curated a dataset of<b> 55,409 chest X-ray </b>
        images from
        <b>
          {" "}
          48,962 patients, including 18,324 males, 30,387 females, and 260
          individuals with undefined gender{" "}
        </b>
        , retrospectively collected from
        <b>
          {" "}
          10 healthcare institutions in Ethiopia studied between 2015 and 2024{" "}
        </b>
        . The dataset includes 31,939 images paired with corresponding radiology
        reports and 11,806 manually annotated images by 11 radiology experts
        using a blinded review process. The annotations focus on localized
        findings, which are particularly relevant for regional disease patterns.
        This dataset, presented both in JPG and DICOM format along with patient
        demographics and machine-readable radiology reports, provides a novel
        resource for developing machine-learning models tailored to
        underrepresented populations. This study aims to enhance global
        diagnostic accuracy and foster equitable chest diagnosis advancements by
        addressing gaps in chest X-ray data diversity and geographical
        representation.
        <br />
        <br />
        <b>In this project my role includes: </b>
        <p>• Leading the data collection team.</p>
        <p>
          • Preparing data collection guidelines based on the healthcare
          institutions data management challenges.
        </p>
        <p>• Preprocessing and standardizing the data into final forms.</p>
        <p>
          • Developing annotation tools, creating annotation guidelines, and
          training/assisting radiologists with the annotation process.
        </p>
        <p>• Analyzing the annotated data and creating a baseline model.</p>
      </>
    ), // Put what this project do, and what problem it solve
    pinned: true, // true/false
    summary:
      "A LacunaFund-funded dataset of 55,409 chest X-ray images from healthcare institutions in Ethiopia, with radiology reports and expert annotations for machine learning.",
    video: {
      src: "/55409-CXR-images-from-11-Ethiopian-healthcare-institutions-compressed.mp4",
      title: "Dataset walkthrough",
      caption:
        "A short video tour of the 55,409 chest X-ray images collected for the Afro Chest X-ray dataset.",
    },
    figures: [
      {
        src: Afro_CXR_1,
        title: "Sample chest X-rays",
        caption:
          "A sample of chest X-rays from the dataset after processing: DICOM files were converted to JPG and every image was renamed with an anonymized identifier, so no patient details travel with the image.",
        alt: "Grid of 18 de-identified chest X-ray images from the Afro Chest X-ray dataset, each labeled with an anonymized file name",
        width: 1210,
        height: 580,
      },
      {
        src: Afro_CXR_2,
        title: "Data distribution by institution",
        caption:
          "The dataset holds 55,409 images from 48,962 patients across 10 healthcare institutions in Ethiopia (18,324 male, 30,378 female, 260 undefined). 31,939 images come with a radiology report. The largest contributors are Bethzatha General Hospital (14,505 images), Myungsung Christian Medical Center (12,800), and Hallelujah General Hospital (10,967).",
        alt: "Table of chest X-ray images per Ethiopian healthcare institution: total images, patients, male and female patients, undefined gender, and images with a report; totals 55,409 images, 48,962 patients, 31,939 images with report",
        width: 1436,
        height: 538,
      },
      {
        src: Afro_CXR_5,
        title: "Annotation distribution by institution",
        caption:
          "11,880 images from 9,785 patients across 7 institutions were manually annotated by radiologists, and 11,737 of them also have a radiology report. Myungsung Christian Medical Center contributes the most annotated images (6,511).",
        alt: "Table of annotated chest X-ray images per institution; totals 11,880 annotated images from 9,785 patients, 11,737 with a radiology report",
        width: 1497,
        height: 436,
      },
      {
        src: Afro_CXR_3,
        title: "Normal vs. abnormal",
        caption:
          "Of the annotated images, 7,073 were labeled abnormal, 4,605 normal, and 196 non-diagnostic, so the annotated set leans toward images with findings.",
        alt: "Bar chart of annotated chest X-rays: 7,073 abnormal, 4,605 normal, 196 non-diagnostic",
        width: 1367,
        height: 643,
      },
      {
        src: Afro_CXR_4,
        title: "Frequency of chest X-ray findings",
        caption:
          "Annotations use 19 finding categories, and one image can carry several findings. Reticulonodular and ground-glass opacity is by far the most common (about 7,000), followed by pleural effusion and cardiomegaly or chamber enlargement. Pneumothorax, mass, opaque hemithorax, and hernia are rare, a long tail that matters when training and evaluating models.",
        alt: "Horizontal bar chart of the frequency of 19 chest X-ray finding categories, led by reticulonodular and ground glass opacity, pleural effusion, and cardiomegaly",
        width: 1990,
        height: 989,
      },
    ],
    topics: ["Radiology", "DICOM", "Anonymization", "Annotation"],
    demo: "https://github.com/asmelashteka/Afro-Chest-X-ray",
    git: `https://github.com/NegasiHaile/afro-chest-x-ray`,
    status: "Paper Writing",
    start_at: "2023-04",
    end_at: "2024-04",
    images: [
      Afro_CXR_1,
      Afro_CXR_2,
      Afro_CXR_3,
      Afro_CXR_4,
      Afro_CXR_5,
      Afro_CXR_6,
    ],
  },

  // EthioAI Hub
  {
    id: 6,
    category: "Web Application", // Web, Mobile, Data, Machine Learning,
    sub_category: "AI Hub", // Health, E-commerce, Real Estate
    title: "EthioAI Hub",
    description: (
      <>
        EthioAI Hub is a searchable catalog of machine learning{" "}
        <b>datasets</b> and <b>models</b> for Ethiopian languages. These
        resources are usually spread across GitHub, Hugging Face and data
        portals; the hub brings them together on one page so they are easy to
        find.
        <br />
        <br />
        Each dataset or model is a card with its name, its type, topic tags
        such as Health, Politics, Religion or LLM, a short description, the
        year, and direct links to where it lives: the GitHub repository, the
        Hugging Face page, or a data portal such as NIH. When a dataset or
        model comes with a research paper, the card links to the paper too.
        <br />
        <br />
        Visitors can search by keyword or filter the list by category. Current
        entries include the HornMT machine translation benchmark for languages
        of the Horn of Africa, the Afro Chest X-ray dataset, the AGE
        Amharic–Ge’ez–English parallel dataset, the Amharic Llama model, the
        Amharic question answering dataset (Amh-QuAD), and the ProverbEval
        benchmark for Amharic, Tigrinya and Afan Oromo.
        <br />
        <br />
        The goal is to make Ethiopian datasets and models easy to find and
        reuse for researchers, students and practitioners.
      </>
    ),
    pinned: true, // true/false
    highlight: true, // shown in the home page Engineering section
    summary:
      "A searchable catalog of machine learning datasets and models for Ethiopian languages, with links to each one on GitHub or Hugging Face and to its paper when there is one.",
    keywords: [
      "Ethiopian AI datasets",
      "Ethiopian language models",
      "Amharic datasets",
      "Tigrinya datasets",
      "Afan Oromo NLP",
      "Ge'ez NLP",
    ],
    figures_heading: "The catalog",
    figures: [
      {
        src: "/images/ethioai-hub.png",
        title: "Search and browse datasets and models",
        caption:
          "The hub lists each dataset or model as a card showing its type, topic tags, a short description, the year, and links to GitHub, Hugging Face or a data portal, plus the paper when one exists. Keyword search and the category filter narrow the list.",
        alt: "EthioAI Hub catalog of Ethiopian datasets and models, with a search box, a category filter, and cards for the HornMT, Afro Chest X-ray and AGE datasets and the Amharic Llama model",
        width: 1672,
        height: 1220,
      },
    ],
    topics: ["Ethiopic NLP", "Datasets", "Models"],
    demo: "https://negasihaile.github.io/ethioai-hub/",
    git: `https://github.com/NegasiHaile/ethioai-hub`,
    status: "Done",
    start_at: "2023-04",
    end_at: "2024-04",
    images: [],
  },

  // Error Analysis of Tigrinya–English MT systems
  {
    id: 10,
    category: "Dataset",
    sub_category: "NLP",
    title: "Error Analysis of ti-en MT systems",
    description: `A dataset for the research project “ERROR ANALYSIS OF TIGRINYA–ENGLISH MACHINE TRANSLATION SYSTEMS”. In this project, we evaluated the status of three state-of-the-art MT systems that support the translation of Tigrinya to and from English: Google translate, Microsoft translator, and Lesan. Tigrinya is a language spoken by 10+ million people.`,
    pinned: false,
    topics: ["MT", "MQM-DQF", "Human eval", "Tigrinya"],
    demo: "https://github.com/NegasiHaile/error-analysis-of-TI-EN-MT-systems",
    git: `https://github.com/NegasiHaile/error-analysis-of-TI-EN-MT-systems`,
    status: "Done",
    start_at: "2023-08",
    end_at: "2023-11",
    images: [],
  },

  // Ambulatory Glucose Profile (AGP) report
  {
    id: 1,
    category: "Web Application", // Web, Mobile, Data, Machine Learning,
    sub_category: "Health", // Health, E-commerce, Real Estate
    title: "Ambulatory Glucose Profile (AGP) report",
    description: `A web app project for Continuous Glucose Monitoring (CGM) data visualization with Ambulatory Glucose Profile (AGP) report focuses on leveraging glucose data to revolutionize diabetes management. It collects real-time glucose data from LibreView, providing actionable insights for patients and clinicians through visaulizing in charts. Key features include Time In Range (TIR) analysis, which highlights the percentage of time a patient’s glucose levels stay within the target range, and Glucose Metrics, offering statistical insights like average glucose and variability. The project also includes Ambulatory Glucose Profile (AGP) for visualizing glucose trends and patterns over 2 weeks (14 days) and Daily Glucose Profile, showcasing day-to-day glucose fluctuations. Together, these tools aim to enhance decision-making, optimize treatment, and improve overall diabetes care.`, // Put what this project do, and what problem it solve
    pinned: true, // true/false
    highlight: true, // shown in the home page Engineering section
    summary:
      "A web app that turns Continuous Glucose Monitoring (CGM) data from LibreView into Ambulatory Glucose Profile (AGP) reports, with Time In Range analysis and glucose metrics.",
    figures: [
      {
        src: AGP_1,
        title: "Time in ranges and glucose metrics",
        caption:
          "Fourteen days of 15-minute CGM readings are summarized as the share of time spent in each glucose range, from very low (below 54 mg/dL) to very high (above 250 mg/dL), next to the clinical goals for type 1 and type 2 diabetes. Alongside it are average glucose, the Glucose Management Indicator (GMI), and glucose variability. The sample test patient spends 37% of the time in the 70–180 mg/dL target range against a goal of more than 70%.",
        alt: "AGP report section showing time in ranges for a test patient (very high 32%, high 21%, target 37%, low 6%, very low 5%) and glucose metrics: average glucose 200 mg/dL, GMI 8.1%",
        width: 1203,
        height: 453,
      },
      {
        src: AGP_3,
        title: "Ambulatory Glucose Profile",
        caption:
          "All 14 days are overlaid onto a single 24-hour day: the line is the median glucose and the shaded bands show the 25–75% and 5–95% ranges. This makes daily patterns easy to spot; in this sample, glucose sits in range overnight and climbs well above the target range in the afternoon.",
        alt: "Ambulatory Glucose Profile chart over 24 hours with median glucose line and percentile bands against the 70–180 mg/dL target range",
        width: 1171,
        height: 553,
      },
      {
        src: AGP_6,
        title: "Daily glucose profiles",
        caption:
          "One small chart per day for the 14-day period, with highs shaded above the target band and lows marked in red, so clinicians can see which days and times drive the averages.",
        alt: "Fourteen daily glucose profile charts, Sunday through Saturday over two weeks, showing highs and lows against the target range",
        width: 1178,
        height: 296,
      },
    ],
    topics: ["CGM", "AGP", "Diabetes", "LibreView"],
    demo: "https://syncagp.vercel.app/",
    git: "https://github.com/NegasiHaile/agp",
    // youtube:
    //   "https://youtube.com/playlist?list=PLIgg_qVBmD-c-yU5_sNkhIO__9FrHLyFh&feature=shared",
    status: "Done",
    start_at: "2023-04",
    end_at: "2026-04",
    images: [AGP_1, AGP_3, AGP_6],
  },

  // HornChat
  {
    id: 7,
    category: "Web Application",
    sub_category: "Chat bot",
    title: "HornChat",
    description: `HornChat is a chatbot built with a combination of Large Language Models(LLM) and Translation Systems to solve the linguistic barriers of low-resource languages specifically Horn of Africa languages. Our mission is to provide a seamless assistance for users to communicate with Large Language Models like ChatGPT using their language.`,
    pinned: true,
    topics: ["LLM", "MT", "OpenAI", "Low-resource"],
    demo: "https://horn-chat.vercel.app",
    git: `https://github.com/NegasiHaile/HornChat`,
    status: "Done",
    start_at: "2023-08",
    end_at: "2023-11",
    images: [HornChat_1, HornChat_2],
  },
];

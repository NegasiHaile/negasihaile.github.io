export const datasets = [
  {
    id: 1,
    title: (
      <>
        <b>Afro Chest X-ray:</b> 55,409 CXR images from Ethiopian healthcare
        institutions
      </>
    ),
    description: (
      <>
        A large-scale chest X-ray imaging dataset from 11 Ethiopian healthcare
        institutions with <b>55,409</b> valid images. Of these,{" "}
        <b>29,725</b> include clinical reports and <b>11,880</b> are
        human-annotated by 10 board-certified radiologists.
        <br />
        <br />
        I led the dataset collection lifecycle by creating and coordinating the
        collection and annotation teams in each institution, and by processing
        and anonymizing the raw data into a machine-learning-ready format.
      </>
    ),
    video:
      "/55409-CXR-images-from-11-Ethiopian-healthcare-institutions-compressed.mp4",
    // Project detail page (the GitHub repository is private for now).
    link: "/projects/afrocxr-afro-chest-x-ray/",
    anchor: "afro-chest-x-ray",
    pinned: true,
  },
];

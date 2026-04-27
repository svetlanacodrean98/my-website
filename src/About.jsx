export default function About() {
  return (
    <div>
      <p>
        I was born in Chisinau, Moldova, but I grew up in Bucharest, Romania.
        During high-school, I became passionate about Mathematics! I studied{" "}
        <a href="https://temp.csie.ase.ro/programe/licenta/economic-informatics">
          Economic Cybernetics, Statistics and Informatics
        </a>{" "}
        at the Bucharest University of Economic Studies, where my favourite
        subject was Data Structures. Following, I finished a{" "}
        <a href="https://vu.nl/en/education/master/artificial-intelligence">
          Master Degree in Artificial Intelligence
        </a>{" "}
        at the Vrije Universiteit Amsterdam, with Deep Learning being my
        favourite subject. Now, I am living in Zurich since two years.
      </p>
      <img src="public/vu.jpeg" width="300"></img>
      <p>
        In my free time, I like to listen to music and dance. My favourite music
        genres are Dancehall and Brazilian Funk. This type of music gives me a
        confidence boost right when I need it! Also, on a good weather I like to
        enjoy some wine at the lake!
      </p>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <img src="public/dance.jpeg" width="300"></img>
        <img src="public/wine.jpeg" width="300"></img>
      </div>
    </div>
  );
}

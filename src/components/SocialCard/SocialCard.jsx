import "./SocialCard.css";

const cardData = [
  {
    id: 1,
    imageUrl: "./src/assets/images/icon-facebook.svg",
    userName: "@nathaniel",
    numbers: "1987",
    title: "FOLLOWERS",
    borderStyle: "#1ca0f2",
    lower_detail: "- 20",
    lower_detailStyle: "#07bb76",
  },

  {
    id: 2,
    imageUrl: "./src/assets/images/icon-twitter.svg",
    userName: "@abram movic",
    numbers: "1044",
    title: "FOLLOWERS",
    isColored: true,
    borderStyle: "#1ca0f2",
    lower_detail: "- 90",
    lower_detailStyle: "#07bb76",
  },

  {
    id: 3,
    imageUrl: "./src/assets/images/icon-instagram.svg",
    userName: "@masterpiece",
    numbers: "11k",
    title: "FOLLOWERS",
    isColored: false,
    borderStyle: "linear-gradient(to right, #ff9e01, #b1075f)",
    lower_detail: "- 1000",
    lower_detailStyle: '#07bb76'
  },

  {
    id: 4,
    imageUrl: "./src/assets/images/icon-youtube.svg",
    userName: "@daniel",
    numbers: "8239",
    title: "SUBSCRIBERS",
    isColored: false,
    borderStyle: "#c4032a",
    lower_detail: "- 1440",
    lower_detailStyle: '#ff3a62'
  },
];

const SocialCard = () => {
  return (
    <div className="container SocialCards">
      {cardData.map((card) => (
        <Cards
          key={card.id}
          imageUrl={card.imageUrl}
          userName={card.userName}
          numbers={card.numbers}
          title={card.title}
          borderStyle={card.borderStyle}
          lower_detail={card.lower_detail}
           lower_detailStyle= {card.lower_detailStyle}
        />
      ))}
    </div>
  );
};

function Cards(props) {
  return (
    <div className="SocialCard">
      <span
        className="border"
        style={{
          background: props.borderStyle,
        }}
      ></span>

      <div className="SocialCardDetails">
        <div className="social_handles">
          <img src={props.imageUrl} alt="social icon" />
          <h3>{props.userName}</h3>
        </div>

        <div className="followerStats">
          <h1>{props.numbers}</h1>

          <p className="Headline">{props.title}</p>

          <span className="lower_detail"
              style={{
                color:  props.lower_detailStyle
              }}
          >{props.lower_detail}</span>
        </div>
      </div>
    </div>
  );
}

export default SocialCard;

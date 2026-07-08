import "./OverView.css";

const OverviewDatas = [
  {
    id: 1,
    imageUrl: "./src/assets/images/icon-facebook.svg",
    numbers: "87",
    title: "Page Views",
    lowerDetail: "- 3%",
    lowerDetailColor: "#07bb76",
    imageSize: 20,
  },

  {
    id: 2,
    imageUrl: "./src/assets/images/icon-facebook.svg",
    numbers: "52",
    title: "Likes",
    lowerDetail: "- 2%",
    lowerDetailColor: "#bb0716",
    imageSize: 20,
  },

  {
    id: 3,
    imageUrl: "./src/assets/images/icon-instagram.svg",
    numbers: "5462",
    title: "Likes",
    lowerDetail: "- 2%",
    lowerDetailColor: "#07bb76",
    imageSize: 20,
  },

  {
    id: 4,
    imageUrl: "./src/assets/images/icon-instagram.svg",
    numbers: "52K",
    title: "Profile Views",
    lowerDetail: "- 2%",
    lowerDetailColor: "#07bb76",
    imageSize: 20,
  },

  {
    id: 5,
    imageUrl: "./src/assets/images/icon-twitter.svg",
    numbers: "117",
    title: "Retweets",
    lowerDetail: "- 303%",
    lowerDetailColor: "#07bb76",
    imageSize: 20,
  },

  {
    id: 6,
    imageUrl: "./src/assets/images/icon-twitter.svg",
    numbers: "507",
    title: "Likes",
    lowerDetail: "- 555%",
    lowerDetailColor: "#07bb76",
    imageSize: 20,
  },

  {
    id: 7,
    imageUrl: "./src/assets/images/icon-youtube.svg",
    numbers: "107",
    title: "Likes",
    lowerDetail: "- 10%",
    lowerDetailColor: "#bb0716",
    imageSize: 20,
  },

  {
    id: 8,
    imageUrl: "./src/assets/images/icon-youtube.svg",
    numbers: "1407",
    title: "Total Views",
    lowerDetail: "- 12%",
    lowerDetailColor: "#bb0716",
    imageSize: 20,
  },
];

function OverView() {
  return (
    <div className="container ">
      <h1 className="OverViewHead"> Overview - Today</h1>
      <div className="overView-containers">
        {OverviewDatas.map((overviewData) => (
          <OverViews
            key={overviewData.id}
            imageUrl={overviewData.imageUrl}
            numbers={overviewData.numbers}
            title={overviewData.title}
            lowerDetail={overviewData.lowerDetail}
            lowerDetailColor={overviewData.lowerDetailColor}
            imageSize={overviewData.imageSize}
          />
        ))}
      </div>
    </div>
  );
}

function OverViews(props) {
  return (
    <div className="overViewCards ">
      <span className="overviewRight">
        {props.title}
        <h1>{props.numbers}</h1>
      </span>
      <div className="overviewLeft">
        <img
          style={{
            width: props.imageSize,
            height: props.imageSize,
          }}
          src={props.imageUrl}
          alt="overviewLeftImage"
        />
        <span
          style={{
            color: props.lowerDetailColor,
            marginTop: '40px'
          }}
        >
          {props.lowerDetail}
        </span>
      </div>
    </div>
  );
}

export default OverView;

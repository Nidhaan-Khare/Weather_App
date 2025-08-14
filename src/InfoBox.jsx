import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox({info}){
    
    let img="https://images.unsplash.com/photo-1735201334208-bfcda74f1bc0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8";
    // let info={
    //         city: "Delhi",
    //         temp: 25.05,
    //         tempMin: 25.05,
    //         tempMax: 25.05,
    //         humidity: 47,
    //         feelsLike: 24.84,
    //         weather: "haze",
    //     };
    console.log(info);

    const hot_img='https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D';
    const cold_img="https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const rain_img="https://media.istockphoto.com/id/1321878632/photo/cloudy-sky-over-beautiful-flood-plain-landscape.webp?a=1&b=1&s=612x612&w=0&k=20&c=IEX0DCeEeWnkakFc1jQxI0oujXoMcU-AD38SP3g08R0=";

    return (
        <div className="InfoBox">
            {/* <h1>shivam- {info.weather}</h1> */}
            <br/><br/>
            <div className="cardContainer">
            <Card sx={{ maxWidth: 345 }}>
              <CardMedia
                sx={{ height: 140 }}
                // image={img}
                image={info.humidity>80 ? rain_img : info.temp>30 ? hot_img : cold_img}
                title="green iguana"
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {info.city} &nbsp;
                  {info.humidity>80 ? <ThunderstormIcon/> : info.temp>30 ? <SunnyIcon/> : <AcUnitIcon/>}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                  <p>Temperature = {info.temp}&deg;c</p>
                  <p>Humidity = {info.humidity}</p>
                  <p>Min Temperature = {info.tempMin}&deg;c</p>
                  <p>max Temperature = {info.tempMax}&deg;c</p>
                  <p>The weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;c</p>
                  <p>weather = {info.weather}</p>
                </Typography>
              </CardContent>
            </Card>
            </div>
        </div>
    )
}
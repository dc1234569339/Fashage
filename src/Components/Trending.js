import React from 'react'
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
function Trending() {
  return (
    <div>
      <div className="text-4xl text-center  oc text-bold">Trending Now</div>
      <div className="card1">
        <Card className="c1" sx={{ maxWidth: 345 }}>
          <CardMedia
            component="img"
            height="500"
            image="Designer2.png"
            alt="green iguana"
          />
        </Card>
        <Card className="c1" sx={{ maxWidth: 345 }}>
          <CardMedia
            component="img"
            height="500"
            image="Designer2.png"
            alt="green iguana"
          />
        </Card>
        <Card className="c1" sx={{ maxWidth: 345 }}>
          <CardMedia
            component="img"
            height="500"
            image="Designer2.png"
            alt="green iguana"
          />
        </Card>
        <Card className="c1" sx={{ maxWidth: 345 }}>
          <CardMedia
            component="img"
            height="500"
            image="Designer2.png"
            alt="green iguana"
          />
        </Card>
        <Card className="c1" sx={{ maxWidth: 345 }}>
          <CardMedia
            component="img"
            height="500"
            image="Designer2.png"
            alt="green iguana"
          />
        </Card>
        <Card className="c1" sx={{ maxWidth: 345 }}>
          <CardMedia
            component="img"
            height="500"
            image="Designer2.png"
            alt="green iguana"
          />
        </Card>

      </div>
      <Button>View More</Button>
      
    </div>
  );
}

export default Trending
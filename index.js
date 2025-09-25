const express=require('express');
const path=require('path');
const app=express();
const port = process.env.PORT || 3000;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine','ejs');

app.use(express.urlencoded({extended:true}));

app.get("/", (req, res) => {
    res.render("home", { error: null, qrCodeUrl: null });
});


app.post('/generate',(req,res)=>{
    const url=req.body.URL;
 
    function isValidUrl(userUrl) {
    const regex = /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)([\/\w\-.?=&%]*)*$/;
    return regex.test(userUrl);
    }

    if (!isValidUrl(url) || !url || url.trim() === "") {
    return res.render("home",{ error: "⚠️ Please enter a valid URL", qrCodeUrl: null });
    }

    const qr=`http://api.qrserver.com/v1/create-qr-code/?data=${url}&size=275x275`;
    res.render('result', { qrCodeUrl: qr });
});

app.listen(port,(req,res)=>{
    console.log("running on local host");
})
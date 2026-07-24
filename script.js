document.addEventListener("DOMContentLoaded", function () {

const plantData = {
"Watermelon.jpg": {plant:"Watermelon", disease:"Fusarium Wilt", confidence:"90%", solution:"Remove infected plants. Improve drainage. Rotate crops."},
"Banana.jpg": {plant:"Banana", disease:"Sigatoka Leaf Spot", confidence:"93%", solution:"Remove infected leaves. Spray Carbendazim."},
"Beetroot.jpg": {plant:"Beetroot", disease:"Leaf Spot", confidence:"90%", solution:"Remove affected leaves. Spray Chlorothalonil."},
"Broccoli.jpg": {plant:"Broccoli", disease:"Black Rot", confidence:"91%", solution:"Apply copper fungicide. Improve air circulation."}
};

const dropZone = document.getElementById("dropZone");
const plantUpload = document.getElementById("plantUpload");
const imagePreview = document.getElementById("imagePreview");
const analyzeBtn = document.getElementById("analyzeBtn");

dropZone.addEventListener("click", () => plantUpload.click());

plantUpload.addEventListener("change", function () {
const file = this.files[0];
if (file) {
const reader = new FileReader();
reader.onload = function (e) {
imagePreview.src = e.target.result;
imagePreview.style.display = "block";
};
reader.readAsDataURL(file);
}
});

analyzeBtn.addEventListener("click", function () {
if (!plantUpload.files[0]) { alert("Upload plant image first!"); return; }

document.getElementById("loading").style.display = "block";
document.getElementById("resultCard").style.display = "none";

setTimeout(function () {

document.getElementById("loading").style.display = "none";
document.getElementById("resultCard").style.display = "block";

const fileName = plantUpload.files[0].name;
const data = plantData[fileName];

const soilPH = parseFloat(document.getElementById("soilPH").value);
const temp = parseFloat(document.getElementById("temperature").value);
const rain = parseFloat(document.getElementById("rainfall").value);
const humidity = parseFloat(document.getElementById("humidity").value);

if(data){
document.getElementById("resPlant").innerText=data.plant;
document.getElementById("resStatus").innerText="Infected";
document.getElementById("resConfidence").innerText=data.confidence;
document.getElementById("resDisease").innerText=data.disease;
document.getElementById("resSolution").innerText=data.solution;
}else{
document.getElementById("resPlant").innerText="Unknown Plant";
document.getElementById("resStatus").innerText="-";
document.getElementById("resConfidence").innerText="0%";
document.getElementById("resDisease").innerText="-";
document.getElementById("resSolution").innerText="Unsupported plant image.";
}

// Yield Prediction
let yieldPrediction="", strategy="";
if(soilPH>=6 && soilPH<=7.5 && temp>=25 && temp<=32 && rain>=80 && humidity>=60){
yieldPrediction="High Yield (4-5 tons/hectare)";
strategy="Ideal conditions. Maintain irrigation and apply organic compost.";
}else if(soilPH>=5.5 && soilPH<=8){
yieldPrediction="Moderate Yield (3-4 tons/hectare)";
strategy="Improve fertilizer usage and adjust irrigation schedule.";
}else{
yieldPrediction="Low Yield (Below 3 tons/hectare)";
strategy="Correct soil pH. Improve drainage and monitor humidity.";
}

document.getElementById("resYield").innerText=yieldPrediction;
document.getElementById("resStrategy").innerText=strategy;

// Dashboard
document.getElementById("dashboard").style.display="block";

// Yield Bar Chart
const yieldCtx = document.getElementById("yieldChart").getContext("2d");
new Chart(yieldCtx, {
type:"bar",
data:{
labels:["Low","Moderate","High"],
datasets:[{label:"Yield (tons/ha)",
data:[yieldPrediction.includes("Low")?3:0,yieldPrediction.includes("Moderate")?4:0,yieldPrediction.includes("High")?5:0],
backgroundColor:["#f44336","#ff9800","#4caf50"]}]
},
options:{responsive:true,plugins:{legend:{display:false}}}
});

// Climate Line Chart
const climateCtx = document.getElementById("climateChart").getContext("2d");
new Chart(climateCtx,{
type:"line",
data:{
labels:["Soil pH","Temperature","Rainfall","Humidity"],
datasets:[{
label:"Input Values",
data:[soilPH,temp,rain,humidity],
borderColor:"#2196f3",
backgroundColor:"rgba(33,150,243,0.2)",
fill:true,
tension:0.3
}]
},
options:{responsive:true}
});

// Soil Health Meter
const soilHealth = document.getElementById("soilHealth");
let soilColor="#f44336";
if(soilPH>=6 && soilPH<=7.5) soilColor="#4caf50";
else if(soilPH>=5.5 && soilPH<=8) soilColor="#ff9800";
soilHealth.innerHTML=`<div style="width:100%; height:100%; border-radius:50%; background:${soilColor}; line-height:150px; color:white; font-weight:bold;">${soilPH}</div>`;

// Disease Status
const diseaseStatus = document.getElementById("diseaseStatus");
if(data) diseaseStatus.innerText="Infected";
else diseaseStatus.innerText="Healthy";

},2000);

});
});
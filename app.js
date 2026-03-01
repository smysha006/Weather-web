$(document).ready(function(){

    $("#getWeather").click(function(){

        let city = $("#city").val();

        if(city === ""){
            alert("Please enter city name");
            return;
        }

        $.ajax({
            url: "https://api.openweathermap.org/data/2.5/weather",
            method: "GET",
            data: {
                q: city,
                appid: "22370f0253b04976ff9ad168e1bd7fea",
                units: "metric"
            },
            success: function(data){
                $("#temp").text("Temperature: " + data.main.temp + " °C");
                $("#humidity").text("Humidity: " + data.main.humidity + " %");
                $("#condition").text("Condition: " + data.weather[0].description);
            },
            error: function(){
                alert("City not found or API error!");
            }
        });

    });

});

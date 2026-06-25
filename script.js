function getLocation() {

    if (!navigator.geolocation) {
        document.getElementById("status").innerHTML = "Geolocation tidak disokong.";
        return;
    }

    document.getElementById("status").innerHTML = "Meminta kebenaran lokasi...";

    navigator.geolocation.getCurrentPosition(

        function(position) {

            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;

            document.getElementById("status").innerHTML = "Lokasi berjaya dikongsi.";
            document.getElementById("latitude").innerHTML = "Latitude: " + latitude;
            document.getElementById("longitude").innerHTML = "Longitude: " + longitude;

        },

        function(error) {

            document.getElementById("status").innerHTML = "Kebenaran lokasi ditolak.";

        }

    );

}
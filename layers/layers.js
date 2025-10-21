var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_Densidadedereasverdesjaneiro2025_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Densidade de áreas verdes janeiro 2025<br />\
    <img src="styles/legend/Densidadedereasverdesjaneiro2025_1_0.png" /> <= 0,0500<br />\
    <img src="styles/legend/Densidadedereasverdesjaneiro2025_1_1.png" /> 0,0500 - 0,1000<br />\
    <img src="styles/legend/Densidadedereasverdesjaneiro2025_1_2.png" /> 0,1000 - 0,2500<br />\
    <img src="styles/legend/Densidadedereasverdesjaneiro2025_1_3.png" /> 0,2500 - 0,4000<br />\
    <img src="styles/legend/Densidadedereasverdesjaneiro2025_1_4.png" /> > 0,4000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Densidadedereasverdesjaneiro2025_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-4352508.787623, -1582297.255557, -4116190.736946, -1340910.989963]
        })
    });
var lyr_Temperaturajaneiro2025_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Temperatura janeiro 2025<br />\
    <img src="styles/legend/Temperaturajaneiro2025_2_0.png" /> <= 16,0000<br />\
    <img src="styles/legend/Temperaturajaneiro2025_2_1.png" /> 16,0000 - 19,0000<br />\
    <img src="styles/legend/Temperaturajaneiro2025_2_2.png" /> 19,0000 - 22,0000<br />\
    <img src="styles/legend/Temperaturajaneiro2025_2_3.png" /> 22,0000 - 24,0000<br />\
    <img src="styles/legend/Temperaturajaneiro2025_2_4.png" /> 24,0000 - 25,0000<br />\
    <img src="styles/legend/Temperaturajaneiro2025_2_5.png" /> > 25,0000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Temperaturajaneiro2025_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-4352508.787623, -1582297.255557, -4116190.736946, -1340910.989963]
        })
    });

        var lyr_GoogleMaps_3 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 0.399000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

lyr_GoogleSatellite_0.setVisible(true);lyr_Densidadedereasverdesjaneiro2025_1.setVisible(true);lyr_Temperaturajaneiro2025_2.setVisible(true);lyr_GoogleMaps_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Densidadedereasverdesjaneiro2025_1,lyr_Temperaturajaneiro2025_2,lyr_GoogleMaps_3];

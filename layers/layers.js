var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_TCD_Admin2_P_1 = new ol.format.GeoJSON();
var features_TCD_Admin2_P_1 = format_TCD_Admin2_P_1.readFeatures(json_TCD_Admin2_P_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TCD_Admin2_P_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TCD_Admin2_P_1.addFeatures(features_TCD_Admin2_P_1);
var lyr_TCD_Admin2_P_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TCD_Admin2_P_1, 
                style: style_TCD_Admin2_P_1,
                popuplayertitle: 'TCD_Admin2_P',
                interactive: true,
    title: 'TCD_Admin2_P<br />\
    <img src="styles/legend/TCD_Admin2_P_1_0.png" /> 0,03 - 0,24<br />\
    <img src="styles/legend/TCD_Admin2_P_1_1.png" /> 0,24 - 0,5<br />\
    <img src="styles/legend/TCD_Admin2_P_1_2.png" /> 0,5 - 0,89<br />\
    <img src="styles/legend/TCD_Admin2_P_1_3.png" /> 0,89 - 1,24<br />\
    <img src="styles/legend/TCD_Admin2_P_1_4.png" /> 1,24 - 1,74<br />\
    <img src="styles/legend/TCD_Admin2_P_1_5.png" /> 1,74 - 2,25<br />\
    <img src="styles/legend/TCD_Admin2_P_1_6.png" /> 2,25 - 2,99<br />\
    <img src="styles/legend/TCD_Admin2_P_1_7.png" /> 2,99 - 4,95<br />\
    <img src="styles/legend/TCD_Admin2_P_1_8.png" /> 4,95 - 6,48<br />\
    <img src="styles/legend/TCD_Admin2_P_1_9.png" /> 6,48 - 7,61<br />\
    <img src="styles/legend/TCD_Admin2_P_1_10.png" /> 7,61 - 10,84<br />' });
var format_Secteur_activite_2 = new ol.format.GeoJSON();
var features_Secteur_activite_2 = format_Secteur_activite_2.readFeatures(json_Secteur_activite_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Secteur_activite_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Secteur_activite_2.addFeatures(features_Secteur_activite_2);
var lyr_Secteur_activite_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Secteur_activite_2, 
                style: style_Secteur_activite_2,
                popuplayertitle: 'Secteur_activite',
                interactive: true,
    title: 'Secteur_activite<br />\
    <img src="styles/legend/Secteur_activite_2_0.png" /> Agricole<br />\
    <img src="styles/legend/Secteur_activite_2_1.png" /> Minier<br />\
    <img src="styles/legend/Secteur_activite_2_2.png" /> Telecom<br />\
    <img src="styles/legend/Secteur_activite_2_3.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_TCD_Admin2_P_1.setVisible(true);lyr_Secteur_activite_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_TCD_Admin2_P_1,lyr_Secteur_activite_2];
lyr_TCD_Admin2_P_1.set('fieldAliases', {'Dept': 'Dept', 'Code_HASC': 'Code_HASC', 'Code_INS': 'Code_INS', 'Chef_lieu': 'Chef_lieu', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Secteur_activite_2.set('fieldAliases', {'Dept': 'Dept', 'Chef_lieu': 'Chef_lieu', 'Secteur': 'Secteur d\'activité', });
lyr_TCD_Admin2_P_1.set('fieldImages', {'Dept': 'TextEdit', 'Code_HASC': 'TextEdit', 'Code_INS': 'TextEdit', 'Chef_lieu': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Secteur_activite_2.set('fieldImages', {'Dept': 'TextEdit', 'Chef_lieu': 'TextEdit', 'Secteur': 'ValueMap', });
lyr_TCD_Admin2_P_1.set('fieldLabels', {'Dept': 'inline label - always visible', 'Code_HASC': 'inline label - always visible', 'Code_INS': 'inline label - always visible', 'Chef_lieu': 'inline label - always visible', 'SHAPE_Leng': 'inline label - always visible', 'SHAPE_Area': 'inline label - always visible', });
lyr_Secteur_activite_2.set('fieldLabels', {'Dept': 'inline label - always visible', 'Chef_lieu': 'inline label - always visible', 'Secteur': 'inline label - always visible', });
lyr_Secteur_activite_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
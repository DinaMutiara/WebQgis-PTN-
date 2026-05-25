var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_AKSESIBILITAS_1 = new ol.format.GeoJSON();
var features_AKSESIBILITAS_1 = format_AKSESIBILITAS_1.readFeatures(json_AKSESIBILITAS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AKSESIBILITAS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AKSESIBILITAS_1.addFeatures(features_AKSESIBILITAS_1);
var lyr_AKSESIBILITAS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AKSESIBILITAS_1, 
                style: style_AKSESIBILITAS_1,
                popuplayertitle: 'AKSESIBILITAS ',
                interactive: true,
    title: 'AKSESIBILITAS <br />\
    <img src="styles/legend/AKSESIBILITAS_1_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/AKSESIBILITAS_1_1.png" /> 2,4km (30 menit)<br />' });
var format_PTNDISURABAYA_2 = new ol.format.GeoJSON();
var features_PTNDISURABAYA_2 = format_PTNDISURABAYA_2.readFeatures(json_PTNDISURABAYA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTNDISURABAYA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNDISURABAYA_2.addFeatures(features_PTNDISURABAYA_2);
var lyr_PTNDISURABAYA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNDISURABAYA_2, 
                style: style_PTNDISURABAYA_2,
                popuplayertitle: 'PTN DI SURABAYA',
                interactive: true,
    title: 'PTN DI SURABAYA<br />\
    <img src="styles/legend/PTNDISURABAYA_2_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNDISURABAYA_2_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNDISURABAYA_2_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNDISURABAYA_2_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNDISURABAYA_2_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNDISURABAYA_2_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNDISURABAYA_2_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNDISURABAYA_2_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNDISURABAYA_2_8.png" /> UPNV Jatim<br />\
    <img src="styles/legend/PTNDISURABAYA_2_9.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_AKSESIBILITAS_1.setVisible(true);lyr_PTNDISURABAYA_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_AKSESIBILITAS_1,lyr_PTNDISURABAYA_2];
lyr_AKSESIBILITAS_1.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNDISURABAYA_2.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'QS WUR': 'QS WUR', 'Didirikan': 'Didirikan', 'Fakultas': 'Fakultas', 'foto': 'foto', });
lyr_AKSESIBILITAS_1.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNDISURABAYA_2.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'QS WUR': 'TextEdit', 'Didirikan': 'Range', 'Fakultas': 'TextEdit', 'foto': 'ExternalResource', });
lyr_AKSESIBILITAS_1.set('fieldLabels', {'fid': 'hidden field', 'Access': 'inline label - always visible', });
lyr_PTNDISURABAYA_2.set('fieldLabels', {'fid': 'no label', 'Nama': 'inline label - always visible', 'Kampus': 'inline label - always visible', 'QS WUR': 'inline label - always visible', 'Didirikan': 'inline label - always visible', 'Fakultas': 'inline label - always visible', 'foto': 'no label', });
lyr_PTNDISURABAYA_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
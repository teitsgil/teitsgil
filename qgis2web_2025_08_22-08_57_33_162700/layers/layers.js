var wms_layers = [];


        var lyr_Loftmyndi_0 = new ol.layer.Tile({
            'title': 'Loftmyndi',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_ornefnihusaflakar_1 = new ol.format.GeoJSON();
var features_ornefnihusaflakar_1 = format_ornefnihusaflakar_1.readFeatures(json_ornefnihusaflakar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ornefnihusaflakar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ornefnihusaflakar_1.addFeatures(features_ornefnihusaflakar_1);
var lyr_ornefnihusaflakar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ornefnihusaflakar_1, 
                style: style_ornefnihusaflakar_1,
                popuplayertitle: 'ornefni-husa-flakar',
                interactive: true,
                title: '<img src="styles/legend/ornefnihusaflakar_1.png" /> ornefni-husa-flakar'
            });
var format_ornefnihusalinur_2 = new ol.format.GeoJSON();
var features_ornefnihusalinur_2 = format_ornefnihusalinur_2.readFeatures(json_ornefnihusalinur_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ornefnihusalinur_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ornefnihusalinur_2.addFeatures(features_ornefnihusalinur_2);
var lyr_ornefnihusalinur_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ornefnihusalinur_2, 
                style: style_ornefnihusalinur_2,
                popuplayertitle: 'ornefni-husa-linur',
                interactive: true,
                title: '<img src="styles/legend/ornefnihusalinur_2.png" /> ornefni-husa-linur'
            });
var format_ornefni_husa_3 = new ol.format.GeoJSON();
var features_ornefni_husa_3 = format_ornefni_husa_3.readFeatures(json_ornefni_husa_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ornefni_husa_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ornefni_husa_3.addFeatures(features_ornefni_husa_3);
var lyr_ornefni_husa_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ornefni_husa_3, 
                style: style_ornefni_husa_3,
                popuplayertitle: 'ornefni_husa',
                interactive: true,
                title: '<img src="styles/legend/ornefni_husa_3.png" /> ornefni_husa'
            });

lyr_Loftmyndi_0.setVisible(true);lyr_ornefnihusaflakar_1.setVisible(true);lyr_ornefnihusalinur_2.setVisible(true);lyr_ornefni_husa_3.setVisible(true);
var layersList = [lyr_Loftmyndi_0,lyr_ornefnihusaflakar_1,lyr_ornefnihusalinur_2,lyr_ornefni_husa_3];
lyr_ornefnihusaflakar_1.set('fieldAliases', {'id': 'id', 'uuid': 'uuid', 'ornefni': 'ornefni', 'nafnberike': 'nafnberike', 'nafnberi': 'nafnberi', 'dagsinnset': 'dagsinnset', 'dagsleidre': 'dagsleidre', 'dagsuppfae': 'dagsuppfae', 'heimild': 'heimild', 'tilvist': 'tilvist', 'gagnaeigan': 'gagnaeigan', 'birtingark': 'birtingark', 'tvinefni': 'tvinefni', 'ornefnalys': 'ornefnalys', 'ornefnaflo': 'ornefnaflo', 'ornefnaf_1': 'ornefnaf_1', 'gagnasafn': 'gagnasafn', });
lyr_ornefnihusalinur_2.set('fieldAliases', {'id': 'id', 'uuid': 'uuid', 'ornefni': 'ornefni', 'nafnberike': 'nafnberike', 'nafnberi': 'nafnberi', 'dagsinnset': 'dagsinnset', 'dagsleidre': 'dagsleidre', 'dagsuppfae': 'dagsuppfae', 'heimild': 'heimild', 'tilvist': 'tilvist', 'gagnaeigan': 'gagnaeigan', 'birtingark': 'birtingark', 'tvinefni': 'tvinefni', 'ornefnalys': 'ornefnalys', 'ornefnaflo': 'ornefnaflo', 'ornefnaf_1': 'ornefnaf_1', 'gagnasafn': 'gagnasafn', });
lyr_ornefni_husa_3.set('fieldAliases', {'id': 'id', 'uuid': 'uuid', 'ornefni': 'ornefni', 'nafnberike': 'nafnberike', 'nafnberi': 'nafnberi', 'dagsinnset': 'dagsinnset', 'dagsleidre': 'dagsleidre', 'dagsuppfae': 'dagsuppfae', 'heimild': 'heimild', 'tilvist': 'tilvist', 'gagnaeigan': 'gagnaeigan', 'birtingark': 'birtingark', 'tvinefni': 'tvinefni', 'ornefnalys': 'ornefnalys', 'ornefnaflo': 'ornefnaflo', 'ornefnaf_1': 'ornefnaf_1', 'gagnasafn': 'gagnasafn', });
lyr_ornefnihusaflakar_1.set('fieldImages', {'id': 'TextEdit', 'uuid': 'TextEdit', 'ornefni': 'TextEdit', 'nafnberike': 'TextEdit', 'nafnberi': 'TextEdit', 'dagsinnset': 'DateTime', 'dagsleidre': 'DateTime', 'dagsuppfae': 'DateTime', 'heimild': 'TextEdit', 'tilvist': 'TextEdit', 'gagnaeigan': 'TextEdit', 'birtingark': 'TextEdit', 'tvinefni': 'TextEdit', 'ornefnalys': 'TextEdit', 'ornefnaflo': 'TextEdit', 'ornefnaf_1': 'TextEdit', 'gagnasafn': 'TextEdit', });
lyr_ornefnihusalinur_2.set('fieldImages', {'id': 'TextEdit', 'uuid': 'TextEdit', 'ornefni': 'TextEdit', 'nafnberike': 'TextEdit', 'nafnberi': 'TextEdit', 'dagsinnset': 'DateTime', 'dagsleidre': 'DateTime', 'dagsuppfae': 'DateTime', 'heimild': 'TextEdit', 'tilvist': 'TextEdit', 'gagnaeigan': 'TextEdit', 'birtingark': 'TextEdit', 'tvinefni': 'TextEdit', 'ornefnalys': 'TextEdit', 'ornefnaflo': 'TextEdit', 'ornefnaf_1': 'TextEdit', 'gagnasafn': 'TextEdit', });
lyr_ornefni_husa_3.set('fieldImages', {'id': 'TextEdit', 'uuid': 'TextEdit', 'ornefni': 'TextEdit', 'nafnberike': 'TextEdit', 'nafnberi': 'TextEdit', 'dagsinnset': 'DateTime', 'dagsleidre': 'DateTime', 'dagsuppfae': 'DateTime', 'heimild': 'TextEdit', 'tilvist': 'TextEdit', 'gagnaeigan': 'TextEdit', 'birtingark': 'TextEdit', 'tvinefni': 'TextEdit', 'ornefnalys': 'TextEdit', 'ornefnaflo': 'TextEdit', 'ornefnaf_1': 'TextEdit', 'gagnasafn': 'TextEdit', });
lyr_ornefnihusaflakar_1.set('fieldLabels', {'id': 'no label', 'uuid': 'no label', 'ornefni': 'no label', 'nafnberike': 'no label', 'nafnberi': 'no label', 'dagsinnset': 'no label', 'dagsleidre': 'no label', 'dagsuppfae': 'no label', 'heimild': 'no label', 'tilvist': 'no label', 'gagnaeigan': 'no label', 'birtingark': 'no label', 'tvinefni': 'no label', 'ornefnalys': 'no label', 'ornefnaflo': 'no label', 'ornefnaf_1': 'no label', 'gagnasafn': 'no label', });
lyr_ornefnihusalinur_2.set('fieldLabels', {'id': 'no label', 'uuid': 'no label', 'ornefni': 'no label', 'nafnberike': 'no label', 'nafnberi': 'no label', 'dagsinnset': 'no label', 'dagsleidre': 'no label', 'dagsuppfae': 'no label', 'heimild': 'no label', 'tilvist': 'no label', 'gagnaeigan': 'no label', 'birtingark': 'no label', 'tvinefni': 'no label', 'ornefnalys': 'no label', 'ornefnaflo': 'no label', 'ornefnaf_1': 'no label', 'gagnasafn': 'no label', });
lyr_ornefni_husa_3.set('fieldLabels', {'id': 'no label', 'uuid': 'no label', 'ornefni': 'no label', 'nafnberike': 'no label', 'nafnberi': 'no label', 'dagsinnset': 'no label', 'dagsleidre': 'no label', 'dagsuppfae': 'no label', 'heimild': 'no label', 'tilvist': 'no label', 'gagnaeigan': 'no label', 'birtingark': 'no label', 'tvinefni': 'no label', 'ornefnalys': 'no label', 'ornefnaflo': 'no label', 'ornefnaf_1': 'no label', 'gagnasafn': 'no label', });
lyr_ornefni_husa_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
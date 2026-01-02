Chart.defaults.font.family = "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif";
Chart.defaults.font.font = '#858796';

(function () {

    fn_IniciaEventos();

})(window);

function fn_IniciaEventos() {
    var FechaInicio = 0;
    var FechaFin = 0;
}
var oConfiguracionActual = {
    dateFormat: 'dd/mm/yy',
    monthNamesShort: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Setiembre", "Octubre", "Noviembre", "Diciembre"],
    changeMonth: true,
    changeYear: true,
    constrainInput: true
}
$(document).ready(function () {

    $(function () {
        $("#txtFechaInicio").datepicker(oConfiguracionActual);
        $("#txtFechaFin").datepicker(oConfiguracionActual);
    });

})
function fn_Limpiar() {
    fn_util_bloquearPantalla('Cargando');
    location.reload();
}


function fn_CargarData() {

    var $anio = $("#cboAnios option:selected").val();

    var opt = { 'anio': $anio };

    fn_util_AjaxWM_Obj(VG_RUTA_SERVIDOR + 'Reportes/ReporteGrafico', opt, function (data) {


        var labels = [];
        var oData = [];

        $.each(data.oGrafico1, function (key, registro) {

            labels.push(registro.sMes + " - " + registro.iAnio);
            oData.push(registro.iTotal);
        });
        var oData2 = [];
        $.each(data.oGrafico2, function (key, registro) {


            oData2.push(registro.iOperacion1, registro.iOperacion2, registro.iOperacion3, registro.iOperacion4);
        });


        fn_PintaGrafico1(labels, oData);
        fn_PintarGrafico2(oData2);

        fn_util_desbloquearPantalla();



    }, function (reponse) {
        fn_util_desbloquearPantalla();
        fn_util_alert("", sNombreUsuario + ". Ocurrió un problema cargando la información, vuélvalo a intentar o comuníquese con su administrador", "E");
    });
}



function fn_CargarAnioData() {


    fn_util_AjaxWM_Obj(VG_RUTA_SERVIDOR + 'Reportes/AniosData', '', function (data) {

        $.each(data.oData, function (key, registro) {
            $("#cboAnios").append('<option value=' + registro.siCodigoColumna + '>' + registro.siCodigoColumna + '</option>');
        });

        fn_util_desbloquearPantalla();

    }, function (reponse) {
        fn_util_desbloquearPantalla();
        fn_util_alert("", sNombreUsuario + ". Ocurrió un problema cargando la información, vuélvalo a intentar o comuníquese con su administrador", "E");
    });
}



function fn_PintaGrafico1(labels, oData) {
    let chartStatus = Chart.getChart("myAreaChart"); // <canvas> id
    if (chartStatus != undefined) {
        chartStatus.destroy();
        //(or)// chartStatus.clear();
    }

    var ctx = document.getElementById("myAreaChart").getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                data: oData,
                label: "Total Reducciones",
                borderColor: "rgba(78, 115, 223, 1)",
                backgroundColor: "rgba(78, 115, 223, 0.05)",
                lineTension: 0.3,
                pointHitRadius: 10,
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Periodo'
                    }
                },
                y: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Cantidad Máxima'
                    }
                }
            }
        }
    });

    //var myLineChart = new Chart(ctx, {
    //    type: 'line',
    //    data: {
    //        labels: labels, 
    //        datasets: [{
    //            label: "Total Reducciones",
    //            lineTension: 0.3,
    //            backgroundColor: "rgba(78, 115, 223, 0.05)",
    //            borderColor: "rgba(78, 115, 223, 1)",
    //            pointRadius: 3,
    //            pointBackgroundColor: "rgba(78, 115, 223, 1)",
    //            pointBorderColor: "rgba(78, 115, 223, 1)",
    //            pointHoverRadius: 3,
    //            pointHoverBackgroundColor: "rgba(78, 115, 223, 1)",
    //            pointHoverBorderColor: "rgba(78, 115, 223, 1)",
    //            pointHitRadius: 10,
    //            pointBorderWidth: 2,
    //            data: oData, 
    //        }],
    //    },
    //    options: {
    //        maintainAspectRatio: false,
    //        layout: {
    //            padding: {
    //                left: 10,
    //                right: 25,
    //                top: 25,
    //                bottom: 0
    //            }
    //        },
    //        scales: {
    //            xAxes: [{
    //                time: {
    //                    unit: 'date'
    //                },
    //                gridLines: {
    //                    display: false,
    //                    drawBorder: false
    //                },
    //                ticks: {
    //                    maxTicksLimit: 7
    //                }
    //            }],
    //            yAxes: [{
    //                ticks: {
    //                    maxTicksLimit: 5,
    //                    padding: 10,
    //                    // Include a dollar sign in the ticks
    //                    callback: function (value, index, values) {
    //                        return ' Total : ' + number_format(value);
    //                    }
    //                },
    //                gridLines: {
    //                    color: "rgb(234, 236, 244)",
    //                    zeroLineColor: "rgb(234, 236, 244)",
    //                    drawBorder: false,
    //                    borderDash: [2],
    //                    zeroLineBorderDash: [2]
    //                }
    //            }],
    //        },
    //        legend: {
    //            display: false
    //        }
    //        ,
    //        tooltips: {
    //            backgroundColor: "rgb(255,255,255)",
    //            bodyFontColor: "#858796",
    //            titleMarginBottom: 10,
    //            titleFontColor: '#6e707e',
    //            titleFontSize: 14,
    //            borderColor: '#dddfeb',
    //            borderWidth: 1,
    //            xPadding: 15,
    //            yPadding: 15,
    //            displayColors: false,
    //            intersect: false,
    //            mode: 'index',
    //            caretPadding: 10,
    //            callbacks: {
    //                label: function (tooltipItem, chart) {
    //                    var datasetLabel = chart.datasets[tooltipItem.datasetIndex].label || '';
    //                    return datasetLabel + ': ' + number_format(tooltipItem.yLabel);
    //                }
    //            }
    //        }
    //    }
    //});

    //var mychart = new Chart()
    //const config = {
    //    type: 'line',
    //    data: oData,
    //    options: {
    //        responsive: true,
    //        plugins: {
    //            legend: {
    //                position: 'top',
    //            },
    //            title: {
    //                display: true,
    //                text: 'Reducciones de Tasa'
    //            }
    //        }
    //    },
    //};
    //// </block:config>

    //// <block:setup:1>
    //const DATA_COUNT = 7;
    //const NUMBER_CFG = { count: DATA_COUNT, min: -100, max: 100 };

    //const labels = Utils.months({ count: 7 });
    //const data = {
    //    labels: labels,
    //    datasets: [
    //        {
    //            label: 'Total Reducciones',
    //            data: Utils.numbers(NUMBER_CFG),
    //            borderColor: Utils.CHART_COLORS.red,
    //            backgroundColor: Utils.transparentize(Utils.CHART_COLORS.red, 0.5),
    //        }
    //    ]
    //};
    //// </block:setup>
}


function fn_PintarGrafico2(oData2) {

    // Pie Chart Example
    //var ctx = document.getElementById("myPieChart");
    //var myPieChart = new Chart(ctx, {
    //    type: 'doughnut',
    //    data: {
    //        labels: ["CRÉDITO NUEVO","REPROGRAMACIÓN", "REFINACIAMIENTO", "AMPLIACIÓN"],
    //        datasets: [{
    //            data: oData2, //[77, 55, 30, 15],
    //            backgroundColor: ['#1E951E', '#0566FB', '#D6A5FA', '#FB8B05'],
    //            hoverBackgroundColor: ['#1E951E', '#0566FB', '#D6A5FA', '#FB8B05'],
    //            hoverBorderColor: "rgba(234, 236, 244, 1)",
    //        }],
    //    },
    //    options: {
    //        maintainAspectRatio: false,
    //        tooltips: {
    //            backgroundColor: "rgb(255,255,255)",
    //            bodyFontColor: "#858796",
    //            borderColor: '#dddfeb',
    //            borderWidth: 1,
    //            xPadding: 15,
    //            yPadding: 15,
    //            displayColors: false,
    //            caretPadding: 10,
    //        },
    //        legend: {
    //            display: false
    //        },
    //        cutoutPercentage: 80,
    //    },
    //});


}



function fn_Buscar() {

    var FechaInicio = $("#txtFechaInicio").val();
    var FechaFin = $("#txtFechaFin").val();

    var oParams = { 'fechaInicio': FechaInicio, 'fechaFin': FechaFin };

    fn_util_AjaxTypeHTML(VG_RUTA_SERVIDOR + 'Home/Reportcharts', oParams ,   function (data) {

        var title = "Nuevo Usuario";

        var botones = {
            "Grabar": function () {
                fn_GuardarUsuario();
            },
            "Cerrar": function () {
                $(this).dialog("close");
            }
        };
        var width = $(window).width();
        var height = $(window).height();

        $("#dialog-form").attr('title', title);

        $("#dialog-form").html(data);

        $("#dialog-form").dialog({
            autoOpen: true,
            height: "350",
            width: "500px",
            modal: true,
            resizable: false,
            closeOnEscape: false,
            draggable: false,
            buttons: botones,
            dialogClass: 'no-close',
            beforeClose: function () {
                $(this).html("");
                $(this).dialog('destroy');
            }
        });
    },
        function (data) {
            fn_util_desbloquearPantalla();
            fn_util_alert("", "Ocurrió un problema al cargar los datos del detalle, vuélvalo a intentar o comuníquese con su administrador.", "E", 100);
        });

}




var oTable; // Variable para almacenar la instancia del objeto DataTable

function fn_Buscar1(idCuadro) {

    var idCuadro = '1';

    var FechaInicio = $("#txtFechaInicio").val();
    var FechaFin = $("#txtFechaFin").val();


    if (!FechaInicio & !FechaFin) {
        // Crear una nueva fila con el mensaje de error
        fn_util_alert("", sNombreUsuario + ", la fecha de Inicial y Final son requerida", "W");
        $('#tblReportePagos tbody').html(mensajeError); // Agregar la fila al cuerpo de la tabla
        return;
    }


    if (!FechaInicio) {
        // Crear una nueva fila con el mensaje de error
        fn_util_alert("", sNombreUsuario + ", la fecha de inicio es requerida", "W");
        $('#tblReportePagos tbody').html(mensajeError); // Agregar la fila al cuerpo de la tabla
        return;
    }
    if (!FechaFin) {
        // Crear una nueva fila con el mensaje de error
        fn_util_alert("", sNombreUsuario + ", la fecha de Fin es requerida", "W");
        $('#tblReportePagos tbody').html(mensajeError); // Agregar la fila al cuerpo de la tabla
        return;
    }

    // Mostrar mensaje de "Descargando Excel..."
    fn_util_bloquearPantalla("Cargando Lista Reporte...");

    var oTable;

    if ($.fn.DataTable.isDataTable('#tblReportePagos')) {
        // Si la tabla ya existe, obtener la instancia del objeto DataTable
        oTable = $('#tblReportePagos').dataTable();
    } else {
        // Si la tabla no existe, crearla
        oTable = $('#tblReportePagos').dataTable({
            // DataTable configurations...
            "bServerSide": false,
            "sAjaxSource": VG_RUTA_SERVIDOR + "Home/Reportcharts",
            "bProcessing": false,
            "sPaginationType": "full_numbers",
            "bFilter": false,
            "bSort": false,
            "bLengthChange": false,
            "bPaginate": false,
            "bInfo": false,

            "aoColumns": [
                { "data": "NRO_LINEA", "sClass": "center" }, // Show the value of NRO_LINEA in the first column
                { "data": "sDOI", "sClass": "center" },
                { "data": "vNombreCliente", "sClass": "center" },
                { "data": "vMoneda", "sClass": "center" },
                { "data": "sMoneda", "sClass": "center" },
                { "data": "Monto", "sClass": "center" },
                { "data": "dFecha_Ingreso", "sClass": "center" },
                { "data": "vAsiento_Contable", "sClass": "center" },
                { "data": "vNroTicket", "sClass": "center" },
                { "data": "sNumero_Credito", "sClass": "center" },
                { "data": "sRubro_Cuenta", "sClass": "center" },

            ],

            "fnServerData": function (sSource, aoData, fnCallback, oSettings) {
                var sParams = { "idCuadro": 1, "iiActivo": 1, "FechaInicio": FechaInicio, "FechaFin": FechaFin };
                /* rowsTotales = result.aaData; */
                //Llamada JQuery-JSON
                oSettings.jqXHR = fn_util_AjaxWM_Obj(sSource, sParams, function (result) {
                    fnCallback(result);
                    iBusqueda = 1;
                    rowsTotales = result.aaData;
                    fn_util_desbloquearPantalla();
                    // Ocultar mensaje de "Descargando Excel..." cuando se complete la carga de la tabla

                }, function (error) {
                    fn_util_desbloquearPantalla();
                    fn_util_alert("", sNombreUsuario + ", ocurrió un inconveniente al listar las tablas, vuélvalo a intentar o comuníquese con su administrador.", "E");
                });
            }
        });
    }

    // Resto del código...
}


function fn_GenerarReporte() {

    $("#chart").empty();

    if (!fn_ValidarFecha())
        return false;



    fn_util_bloquearPantalla('Cargando');
    /*google.load('visualization', '1.0', {
        'packages': ['corechart'],
        'callback': drawChart
    });*/
    drawChart();
}

function fn_ValidarFecha() {

    var isOk = true;
    var $FechaInicio = $("#txtFechaInicio").val();
    var $sFeChaFin = $("#txtFechaFin").val();


    if ($FechaInicio == "") {
        isOk = false;
        fn_util_desbloquearPantalla();
        fn_util_alert("", sNombreUsuario + ",La Fecha de Inicio es requerida.", "W", 0);
        $("#txtFechaInicio").focus();
        return false;
    }
    if ($sFeChaFin == "") {
        isOk = false;
        fn_util_desbloquearPantalla();
        fn_util_alert("", sNombreUsuario + ",La Fecha final es requerida.", "W", 0);
        $("#txtFechaFin").focus();
        return false;
    }

    return isOk;
}
function drawChart() {

    var $FechaInicio = $("#txtFechaInicio").val();
    var $sFeChaFin = $("#txtFechaFin").val();

    var FechaInicio = $("#txtFechaInicio").val();
    var FechaFin = $("#txtFechaFin").val();


    if (!FechaInicio & !FechaFin) {
        // Crear una nueva fila con el mensaje de error
        fn_util_alert("", sNombreUsuario + ", la fecha de Inicial y Final son requerida", "W");
        $('#tblReportePagos tbody').html(mensajeError); // Agregar la fila al cuerpo de la tabla
        return;
    }


    if (!FechaInicio) {
        // Crear una nueva fila con el mensaje de error
        fn_util_alert("", sNombreUsuario + ", la fecha de inicio es requerida", "W");
        $('#tblReportePagos tbody').html(mensajeError); // Agregar la fila al cuerpo de la tabla
        return;
    }
    if (!FechaFin) {
        // Crear una nueva fila con el mensaje de error
        fn_util_alert("", sNombreUsuario + ", la fecha de Fin es requerida", "W");
        $('#tblReportePagos tbody').html(mensajeError); // Agregar la fila al cuerpo de la tabla
        return;
    }

    // Mostrar mensaje de "Descargando Excel..."
    fn_util_bloquearPantalla("Cargando Lista Reporte...");

    var oParams = { 'sFechaIni': $FechaInicio, 'sFechaFin': $sFeChaFin };


    fn_util_AjaxWM_Obj(VG_RUTA_SERVIDOR + "Reportes/ReporteAprobadosRechazados", oParams, function (result) {

        var sMensaje = "";
        if (result.iTotal > 0) {
            sMensaje = "El reporte se fue generado puede descargarlo desde [EXPORTAR RESULTADO]";

            $("#btnResumen").show();
        } else {
            $("#btnResumen").hide();
            sMensaje = "No existen resultados para exportar!";
        }

        $("#spHistoria").html(sMensaje);



        fn_util_desbloquearPantalla();

    }, function (data) {

        fn_util_desbloquearPantalla();
        fn_util_alert("", sNombreUsuario + ", ocurrió un inconveniente al registrar los productos, vuélvalo a intentar o comuníquese con su administrador.", "E");
    });


}

function number_format(number, decimals, dec_point, thousands_sep) {
    // *     example: number_format(1234.56, 2, ',', ' ');
    // *     return: '1 234,56'
    number = (number + '').replace(',', '').replace(' ', '');
    var n = !isFinite(+number) ? 0 : +number,
        prec = !isFinite(+decimals) ? 0 : Math.abs(decimals),
        sep = (typeof thousands_sep === 'undefined') ? ',' : thousands_sep,
        dec = (typeof dec_point === 'undefined') ? '.' : dec_point,
        s = '',
        toFixedFix = function (n, prec) {
            var k = Math.pow(10, prec);
            return '' + Math.round(n * k) / k;
        };
    // Fix for IE parseFloat(0.55).toFixed(0) = 0;
    s = (prec ? toFixedFix(n, prec) : '' + Math.round(n)).split('.');
    if (s[0].length > 3) {
        s[0] = s[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, sep);
    }
    if ((s[1] || '').length < prec) {
        s[1] = s[1] || '';
        s[1] += new Array(prec - s[1].length + 1).join('0');
    }
    return s.join(dec);
}

var densityCanvas = document.getElementById("densityChart");

 
 

var densityData = {
    label: 'Total Comprobantes',
    data: [5427, 5243, 5514, 3933, 1326, 687, 1271, 1638],
    backgroundColor: 'rgba(0, 99, 132, 0.6)',
    borderColor: 'rgba(0, 99, 132, 1)',
    yAxisID: "y-axis-density"
};

var gravityData = {
    label: 'Cantidad Comprobantes',
    data: [3.7, 8.9, 9.8, 3.7, 23.1, 9.0, 8.7, 11.0],
    backgroundColor: 'rgba(99, 132, 0, 0.6)',
    borderColor: 'rgba(99, 132, 0, 1)',
    yAxisID: "y-axis-gravity"
};

var planetData = {
    labels: ["Enero", "Febrero", "Marzo", "Abril", "Mayor", "Junio", "Julio", "Agosto"],
    datasets: [densityData, gravityData]
};

var chartOptions = {
    scales: {
        xAxes: [{
            barPercentage: 1,
            categoryPercentage: 0.6
        }],
        yAxes: [{
            id: "y-axis-density"
        }, {
            id: "y-axis-gravity"
        }]
    }
};

var barChart = new Chart(densityCanvas, {
    type: 'bar',
    data: planetData,
    options: chartOptions
});
 
$(document).ready(function () {


}) 
 
function fn_RegistroCitaM() { 
    var vNombres = $("#txtNombres").val();
    var vEmail = $("#TXTEmail").val();
    var vDoctor = $("#TxTvDoctor").val();
    var iTelefono = $("#txtTelefono").val();
    var itxtGnero = $("#txtGnero").val();
    var vtxtNom_Clinica = $("#category1").val();
    var vfechaCitaMedica = $("#datepicker").val();
    var selected =  $("#chkComercial_RVNo").is(":checked") == true ? "No" : "Si"
    var vtxComenda = $("#Comentario").val(); 
    var oParams = {
        "vNombres": vNombres,
        "vEmail": vEmail,
        "vDoctor": vDoctor,
        "iTelefono": iTelefono,
        "itxtGnero": itxtGnero,
        "vtxtNom_Clinica": vtxtNom_Clinica,
        "vfechaCitaMedica": vfechaCitaMedica,
        "selected": selected,
        "selected": vtxComenda,
        
        "iIAccion": 1
    }; 
     fn_util_AjaxWM_Obj(VG_RUTA_SERVIDOR + 'MetodosIwsController/RegistroCitaMedica', oParams, function (result) {

                    fn_util_desbloquearPantalla();
                    if (result.iResultado) {
 
                        fn_util_alert("", sMensaje, "S");

                    }
                    else {
                        fn_util_alert("", sNombreUsuario + ", hubo un problema al momento de registrar la cita medica.", "W");
                    }


                }, function (data) {

                    fn_util_desbloquearPantalla();
                    fn_util_alert("", sNombreUsuario + ", ocurrió un inconveniente al registrar la cita medica, vuélvalo a intentar o comuníquese con su administrador.", "E");
               

     
         
    });

}


 

 



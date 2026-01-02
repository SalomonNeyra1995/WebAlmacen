using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebCEBEC.Controllers
{
    public class BitacoraClienteModel
    {
        public List<ComboBE> cboTipoBusqueda = new List<ComboBE>();
        public string sTipoBusqueda { get; set; }
        public int sUsuario { get; set; }
        public string sCussp { get; set; }
        public string sDni { get; set; }
        public string sNombre { get; set; }
        public DateTime dpFechaIni { get; set; }
        public DateTime dpFechaFin { get; set; }
        public List<RolUsuarioBE> lstUsuario = new List<RolUsuarioBE>();

        public List<AgenteBE> cboJefeComercial { get; set; }
        public string sJefeComercial { get; set; }
        public List<ComboBE> cboSupervisor { get; set; }
        public string sSupervisor { get; set; }
        public List<ComboBE> cboAgencia { get; set; }
        public string sAgencia { get; set; }
        public List<ComboBE> cboAgente { get; set; }
        public string sAgente { get; set; }
        public int codJefeComercial { get; set; }
        public int codSupervisor { get; set; }
        public int codAgencia { get; set; }
        public int codAgente { get; set; }


    }
}
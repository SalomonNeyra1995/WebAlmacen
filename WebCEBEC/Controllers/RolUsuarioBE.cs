using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebCEBEC.Controllers
{
    public class RolUsuarioBE
    {
        public RolUsuarioBE()
        {
        }
        public RolUsuarioBE(int codUsuario, string NomUsuario)
        {
            this.nCodUsuario = codUsuario;
            this.sNomUsuario = NomUsuario;
        }
        public int nCodUsuario { get; set; }
        public string sNomUsuario { get; set; }
        public string sApeUsuario { get; set; }
        public int nCodJefe { get; set; }
        public int nCodSupervisor { get; set; }
        public int nCodAgencia { get; set; }
        public int nCodAgente { get; set; }

        public string flag { get; set; }

    }
}
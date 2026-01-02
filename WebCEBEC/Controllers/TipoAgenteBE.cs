using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebCEBEC.Controllers
{
    public class TipoAgenteBE
    {
        #region Miembros Privados
        private int mcodTipoAgente;
        private string mnomTipoAgente;
        private bool mflgTipoAgente;
        #endregion
        #region Constructores
        public TipoAgenteBE()
        {
        }
        public TipoAgenteBE(int codTipoAgente)
        {
            mcodTipoAgente = codTipoAgente;
        }
        public TipoAgenteBE(int codTipoAgente, string nomTipoAgente)
        {
            mcodTipoAgente = codTipoAgente;
            mnomTipoAgente = nomTipoAgente;
        }
        #endregion
        #region Propiedades
        public bool FlgTipoAgente
        {
            get { return this.mflgTipoAgente; }
            set { this.mflgTipoAgente = value; }
        }
        public int CodTipoAgente
        {
            get { return this.mcodTipoAgente; }
            set { this.mcodTipoAgente = value; }
        }
        public string NomTipoAgente
        {
            get { return this.mnomTipoAgente; }
            set { this.mnomTipoAgente = value; }
        }
        #endregion
    }
}
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebCEBEC.Controllers
{
    public class TipoDocumentoBE
    {
        private int mcodDocumento;
        private string mcodDocCotizador;
        private string mDesDoc;

        public TipoDocumentoBE()
        {

        }
        public int CodDocumento
        {
            get { return mcodDocumento; }
            set { this.mcodDocumento = value; }
        }
        public string CodDocCotizador
        {
            get { return mcodDocCotizador; }
            set { this.mcodDocCotizador = value; }
        }
        public string DesDocumento
        {
            get { return mDesDoc; }
            set { this.mDesDoc = value; }
        }
   
}
}
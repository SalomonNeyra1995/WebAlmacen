using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebCEBEC.Controllers
{
    public class ComboBE
    {
        #region Constructores

        public ComboBE() { }

        public ComboBE(string Value)
        {
            this.sDescript = Value;
            this.sValue = Value;
        }

        public ComboBE(string Descript, string Value)
        {
            this.sDescript = Descript;
            this.sValue = Value;
        }

        #endregion

        public string sDescript { get; set; }
        public string sValue { get; set; }

    }
}
sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.emp.zempui5app.controller.Empinfo", {
        onInit() {
            this.getOwnerComponent().getRouter().getRoute("RouteEmpinfo").attachPatternMatched(this.onPatternMatched, this)
        },
        onPatternMatched: function (oEvent) {
            var empId = oEvent.getParameter("arguments").key
            this.empId = empId;
            this.getView().bindElement("oModel>/EmployeeSet('" + empId + "')");
        },
        onDownload: function () {
            var url = "/sap/opu/odata/sap/ZUSM_EMPLOYEE_DETAILS_SRV/EmpFileSet('"+this.empId+"')/$value";
            sap.m.URLHelper.redirect(url,false);

        },
        onPressBack: function () {
            history.go(-1);
        },
        onDocDownload:function(oEvent){
            var fileName = oEvent.getSource().getParent().getBindingContext("oModel").getObject().Filename;
            var url = "/sap/opu/odata/sap/ZUSM_EMPLOYEE_DETAILS_SRV/EmpdocSet(Empid='"+this.empId+"',Filename='"+fileName+"')/$value";
            sap.m.URLHelper.redirect(url,false);
        }
        
    });
});
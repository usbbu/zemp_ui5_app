sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("com.emp.zempui5app.controller.Edit_emp", {
        onInit() {
            this.getOwnerComponent().getRouter().getRoute("RouteEdit_emp").attachPatternMatched(this.onPatternMatched, this)
        },
        onPatternMatched: function (oEvent) {
            var empId = oEvent.getParameter("arguments").key
            this.getView().bindElement("oModel>/EmployeeSet('" + empId + "')");
        },
        onPressBack: function () {
            history.go(-1);
        },
        onPressSave: function () {
            var Empid = this.byId("oIpEmpId").getValue();
            var EmpName = this.byId("oIpName").getValue();
            var EmpDesig = this.byId("oIpDesign").getValue();
            var EmpEmail = this.byId("oIpEmailId").getValue();
            var EmpSalary = this.byId("oIpSala").getValue();
            var EmpStatus = this.byId("oIpEmpStatus").getValue();
            var Phone = this.byId("oIpPhoneNum").getValue();
            var EmpRating = this.byId("oIpEmpRating").getValue();
            var payload = {
                Empid: Empid,
                Name: EmpName,
                Desig: EmpDesig,
                Email: EmpEmail,
                Salary: EmpSalary,
                Status: EmpStatus,
                Phone: Phone,
                Rating: parseInt(EmpRating)

            };
            var oModel = this.getOwnerComponent().getModel("oModel");
            oModel.update("/EmployeeSet('" + Empid + "')", payload, {
                success: function (req, res) {
                    MessageBox.success("Employee Record Updated Successfully");

                },
                error: function (oError) {
                    MessageBox.error(JSON.parse(oError.responseText).error.message.value);

                }

            });
            //MessageBox.success("All Entred fields are validated successfully");
        },

        onPressCancel: function () {
            history.go(-1);
        }
    });
});
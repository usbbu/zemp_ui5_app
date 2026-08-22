sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/Sorter",
    "sap/ui/export/Spreadsheet"
], (Controller, MessageBox, Filter, Sorter, Spreadsheet) => {
    "use strict";

    return Controller.extend("com.emp.zempui5app.controller.Emp", {
        onInit() {
        },
        onPress: function (oEvent) {
            var empId = oEvent.getSource().getBindingContext("oModel").getObject().Empid;
            this.getOwnerComponent().getRouter().navTo("RouteEmpinfo", {
                key: empId
            });
            //this.byId("oSFEmpDetails").bindElement("oModel>/EmployeeSet('"+empId+"')") ;
        },
        onPressCreate: function () {
            this.getOwnerComponent().getRouter().navTo("RouteCreate_emp");
        },
        OnPressGo: function () {
            var aFilters = [];
            var aSorter = [];
            var empId = this.byId("oIpEmpId").getValue();
            var EmpName = this.byId("oIpName").getValue();
            var Empdesig = this.byId("oIpDesig").getValue();
            var salopr = this.byId("Oselopr").getSelectedKey();
            var salary = this.byId("oIpSal").getValue();
            if (empId !== "") {
                aFilters.push(new Filter("Empid", "EQ", empId));
            }

            if (EmpName !== "") {
                aFilters.push(new Filter("Name", "EQ", EmpName));
            }

            if (Empdesig !== "") {
                aFilters.push(new Filter("Desig", "EQ", Empdesig));
            }

            if (salopr !== "" && salary !== "") {
                aFilters.push(new Filter("Salary", salopr, salary))
            }

            this.byId("oEmpTable").getBinding("items").filter(aFilters);
            //Grouping Logic
            var groupField = this.byId("oGroupField").getSelectedKey();
            var groupIndex = this.byId("oRBGrouping").getSelectedIndex();
            var secondGroupIndex = groupIndex === 0 ? false : true;
            if (groupField !== "" && groupIndex !== -1) {
                aSorter.push(new Sorter(groupField, secondGroupIndex, function (oBindingContext) {
                    var designation = oBindingContext.getObject().Desig;
                    return {
                        key: designation,
                        text: designation
                    }

                }));
            }
            //Logic for sorting
            var sortField = this.byId("oSortField").getSelectedKey();
            var OrderIndex = this.byId("oRBSorter").getSelectedIndex();
            var sendoper = OrderIndex === 0 ? false : true;
            if (sortField !== "" && OrderIndex !== -1) {
                aSorter.push(new Sorter(sortField, sendoper));
            }
            this.byId("oEmpTable").getBinding("items").sort(aSorter);

        },
        OnPressRest: function () {
            this.byId("oIpEmpId").setValue("");
            this.byId("oIpName").setValue("");
            this.byId("oIpDesig").setValue("");
            this.byId("Oselopr").setSelectedKey("");
            this.byId("oIpSal").setValue("");
            this.byId("oSortField").setSelectedKey("");
            this.byId("oRBSorter").setSelectedIndex(-1)
            this.byId("oGroupField").setSelectedKey("");
            this.byId("oRBGrouping").setSelectedIndex(-1)
            this.byId("oEmpTable").getBinding("items").sort([]);
            this.byId("oEmpTable").getBinding("items").filter([]);
        },
        onPressEmpEdit: function () {
            var empiD = this.byId("oEmpTable").getSelectedItem().getBindingContext("oModel").getObject().Empid;
            this.getOwnerComponent().getRouter().navTo("RouteEdit_emp", {
                key: empiD
            });
        },
        onPressEmpDelete: function () {
            var empiD = this.byId("oEmpTable").getSelectedItem().getBindingContext("oModel").getObject().Empid;
            var oModel = this.getOwnerComponent().getModel("oModel");
            oModel.remove("/EmployeeSet('" + empiD + "')", {
                success: function (req, res) {
                    MessageBox.success("Employee Record Deleted Successfully");

                },
                error: function (oError) {
                    MessageBox.error(JSON.parse(oError.responseText).error.message.value);

                }

            });
            //MessageBox.success("All Entred fields are validated successfully");
        },
         onPressExport: function () {
            var oClos, oRowBinding, oSettings, oSheet;
            oRowBinding = this.getView().byId('oEmpTable').getBinding('items');
            oClos = [{
                label: 'Employee Id',
                property: 'Empid'
            },
            {
                label: 'Name',
                property: 'Name'
            },
            {
                label: 'Designation',
                property: 'Desig'

            },
            {
                label: 'Email Id',
                property: 'Email'

            },
            {
                label: 'Salary',
                property: 'Salary',
                type: 'Number',
                delimiter: true,
                scale: 2
            },
            {
                label: 'Status',
                property: 'Status'
            },
            {
                label: 'Phone Number',
                property: 'Phone'
            },
            {

                label: 'Rating',
                property: 'Rating'

            }];
            oSettings = {
                workbook: {
                    columns: oClos
                },
                dataSource: oRowBinding,
                fileName: 'Employee.xlsx',
                Worker: true
            };
            oSheet = new Spreadsheet(oSettings);
            oSheet.build().finally(function () {
                oSheet.destroy();
            });

        }
    });
});
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel",
    "sap/ui/unified/FileUploaderParameter"
], (Controller, MessageBox, JSONModel, FileUploaderParameter) => {
    "use strict";

    return Controller.extend("com.emp.zempui5app.controller.Create_emp", {
        onInit() {
            this.CertfiModel = new JSONModel({
                aCert: []

            });
            this.getView().setModel(this.CertfiModel, "CertfiModel");

        },
        onPressSave: function () {
            var allIsWell = true;
            var Empid = this.byId("oIpEmpId").getValue();
            var EmpName = this.byId("oIpName").getValue();
            var EmpDesig = this.byId("oIpDesignation").getValue();
            var EmpEmail = this.byId("oIpEmail").getValue();
            var EmpSalary = this.byId("oIpSal").getValue();
            var EmpStatus = this.byId("oIpStatus").getValue();
            var Phone = this.byId("oIpPhone").getValue();
            var EmpRating = this.byId("oIpRating").getValue();

            //Start of EMP ID Validation
            if (Empid == "") {
                allIsWell = false;
                //MessageBox.error("Please Enter the Valid Employee id ");
                this.byId("oIpEmpId").setValueState("Error");
                this.byId("oIpEmpId").setValueStateText("Please Enter Employee Id");
            } else {
                this.byId("oIpEmpId").setValueState("None");
                var EmpidRegex = /^[A-Za-z0-9]{6}$/;
                if (!Empid.match(EmpidRegex)) {
                    allIsWell = false;
                    this.byId("oIpEmpId").setValueState("Error");
                    this.byId("oIpEmpId").setValueStateText("Invalid Employee Id Format");
                } else {
                    this.byId("oIpEmpId").setValueState("None");
                }
            }
            //End of EMP ID Validation

            //Start of EMP Name Validation
            if (EmpName == "") {
                allIsWell = false;
                this.byId("oIpName").setValueState("Error");
                this.byId("oIpName").setValueStateText("Please Enter Employee Name");
            } else {
                this.byId("oIpName").setValueState("None");
                var EmpNameRegex = /^(?=.{1,35}$)[A-Za-z]+(?: [A-Za-z]+)*$/;
                if (!EmpName.match(EmpNameRegex)) {
                    allIsWell = false;
                    this.byId("oIpName").setValueState("Error");
                    this.byId("oIpName").setValueStateText("Invalid Employee Name Format");
                } else {
                    this.byId("oIpName").setValueState("None");
                }
            }
            //End of EMP Name Validation

            //Start of Designation Validation
            if (EmpDesig == "") {
                allIsWell = false;
                this.byId("oIpDesignation").setValueState("Error");
                this.byId("oIpDesignation").setValueStateText("Please Enter Employee Designation");
            } else {
                this.byId("oIpDesignation").setValueState("None");
                var EmpDesigRegex = /^(?=.{1,25}$)[A-Za-z]+(?: [A-Za-z]+)*$/;
                if (!EmpDesig.match(EmpDesigRegex)) {
                    allIsWell = false;
                    this.byId("oIpDesignation").setValueState("Error");
                    this.byId("oIpDesignation").setValueStateText("Invalid Employee Designation Format");
                } else {
                    this.byId("oIpDesignation").setValueState("None");
                }
            }
            //End of Designation Validation

            //Start of validation for Emial
            if (EmpEmail == "") {
                allIsWell = false;
                this.byId("oIpEmail").setValueState("Error");
                this.byId("oIpEmail").setValueStateText("Please Enter Employee Email");
            } else {
                this.byId("oIpEmail").setValueState("None");
                var EmpEmailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
                if (!EmpEmail.match(EmpEmailRegex)) {
                    allIsWell = false;
                    this.byId("oIpEmail").setValueState("Error");
                    this.byId("oIpEmail").setValueStateText("Invalid Employee Email Format");
                } else {
                    this.byId("oIpEmail").setValueState("None");
                }
            }
            //End of validation for Email

            //Start of validation for Emp Salary
            if (EmpSalary == "") {
                allIsWell = false;
                this.byId("oIpSal").setValueState("Error");
                this.byId("oIpSal").setValueStateText("Please Enter the Valid Salary");
            } else {
                this.byId("oIpSal").setValueState("None");
                var EmpSalRegex = /^[0-9]+(\.[0-9]+)?$/;
                if (!EmpSalary.match(EmpSalRegex)) {
                    allIsWell = false;
                    this.byId("oIpSal").setValueState("Error");
                    this.byId("oIpSal").setValueStateText("Invalid Employee Status Format");
                } else {
                    this.byId("oIpSal").setValueState("None");
                }
            }
            //End of validation for Emp salary

            //Start of validation for Emp status
            if (EmpStatus == "") {
                allIsWell = false;
                this.byId("oIpStatus").setValueState("Error");
                this.byId("oIpStatus").setValueStateText("Please Enter Employee Status");
            } else {
                this.byId("oIpStatus").setValueState("None");
                var EmpStatusRegex = /^(?=.{1,15}$)[A-Za-z]+(?: [A-Za-z]+)*$/;
                if (!EmpStatus.match(EmpStatusRegex)) {
                    allIsWell = false;
                    this.byId("oIpStatus").setValueState("Error");
                    this.byId("oIpStatus").setValueStateText("Invalid Employee Status Format");
                } else {
                    this.byId("oIpStatus").setValueState("None");
                }
            }
            //End of validation for Emp Status

            //Start of validation for Emp phone
            if (Phone == "") {
                allIsWell = false;
                this.byId("oIpPhone").setValueState("Error");
                this.byId("oIpPhone").setValueStateText("Please Enter Employee Status");
            } else {
                this.byId("oIpPhone").setValueState("None");
                var EmpStatusRegex = /^[0-9]{10}$/;
                if (!Phone.match(EmpStatusRegex)) {
                    allIsWell = false;
                    this.byId("oIpPhone").setValueState("Error");
                    this.byId("oIpPhone").setValueStateText("Invalid Employee Status Format");
                } else {
                    this.byId("oIpPhone").setValueState("None");
                }
            }
            //End of validation for Emp phone

            //Start of validation for Emp Rating
            if (EmpRating == "") {
                allIsWell = false;
                this.byId("oIpRating").setValueState("Error");
                this.byId("oIpRating").setValueStateText("Please Enter Employee Status");
            } else {
                this.byId("oIpRating").setValueState("None");
                var EmpStatusRegex = /^[0-9]{1,2}$/;
                if (!EmpRating.match(EmpStatusRegex)) {
                    allIsWell = false;
                    this.byId("oIpRating").setValueState("Error");
                    this.byId("oIpRating").setValueStateText("Invalid Employee Status Format");
                } else {
                    this.byId("oIpRating").setValueState("None");
                }
            }
            //End of validation for Emp Rating
            if (allIsWell === true) {
                var payload = {
                    Empid: Empid,
                    Name: EmpName,
                    Desig: EmpDesig,
                    Email: EmpEmail,
                    Salary: EmpSalary,
                    Status: EmpStatus,
                    Phone: Phone,
                    Rating: parseInt(EmpRating),
                    toCertifications: this.CertfiModel.getData().aCert

                };
                var oModel = this.getOwnerComponent().getModel("oModel");
                oModel.create("/EmployeeSet", payload, {
                    success: function (req, res) {
                        MessageBox.success("Employee Created Successfully");
                        //This will handel the single file uploade
                        this.UploadFile();
                        //This will handel the multiple files uploade
                        this.uploadEmpDoc();
                    }.bind(this),
                    error: function (oError) {
                        MessageBox.error(JSON.parse(oError.responseText).error.message.value);

                    }

                });
                //MessageBox.success("All Entred fields are validated successfully");
            }




        },
        onFileSelect: function (oEvent) {
            this.fileName = oEvent.getParameter("files")[0].name;
            this.fileType = oEvent.getParameter("files")[0].type;

        },
        UploadFile: function () {
            var oFileUploader = this.byId("oFileUploader");
            var EMPID = this.byId("oIpEmpId").getValue();
            var slug = EMPID + "," + this.fileName;
            oFileUploader.destroyHeaderParameters();
            //oFileUploader.removeAllHeaderParameters();
            //1.Addding Slug parameter
            oFileUploader.addHeaderParameter(new FileUploaderParameter({
                name: "slug",
                value: slug

            }));

            //2 Add File Type parameter
            oFileUploader.addHeaderParameter(new FileUploaderParameter({
                name: "Content-Type",
                value: this.fileType

            }));
            //3 Add XCSRF Token
            //var oModel = this.getOwnerComponent().getModel("oModel");
            //var sToken = oModel.getSecurityToken();
            this.getOwnerComponent().getModel("oModel").refreshSecurityToken();
            oFileUploader.addHeaderParameter(new FileUploaderParameter({
                name: "x-csrf-token",
                value: this.getOwnerComponent().getModel("oModel").getHeaders()['x-csrf-token']
                // value:sToken

            }));
            //4 Add File upload Function this function will convert the upladed file to binary
            oFileUploader.upload();


        },
        onUploadeComplete: function (oEvent) {
            var status = oEvent.getParameter("status");
            if (status === 201 || status === 202 || status === 204) {
                MessageBox.success("Your Profile Picture Uploade Successfully");

            }
            else {
                MessageBox.error("File Uploade Failed Please Contact Support Team");

            }


        },
        //Code for Multiple file uploader
        uploadEmpDoc: function () {
            var ouploadSet = this.byId("idUploadSet");
            var aItems = ouploadSet.getIncompleteItems();
            var EMpid = this.byId("oIpEmpId").getValue();
            for (var i = 0; i < aItems.length; i++) {
                var FileName = aItems[i].getFileName();
                // Step1 construct the slug parameters
                var slug = EMpid + "," + FileName;
                var OSlug = new sap.ui.core.Item({
                    key: "SLUG",
                    text: slug
                });
                
                //Step2 construct XCSRF Token
                this.getOwnerComponent().getModel("oModel").refreshSecurityToken();
                var oXCSFR = new sap.ui.core.Item({
                    key: "X-CSRF-Token",
                    text: this.getOwnerComponent().getModel("oModel").getSecurityToken()

                });

                ouploadSet.addHeaderField(oXCSFR);
                ouploadSet.addHeaderField(OSlug);
                //Upload file content 
                ouploadSet.uploadItem(aItems[i]);
              
                ouploadSet.removeAllHeaderFields();
            }


        },
        onDocuploadComplete: function (oEvent) {
            var ostatus = oEvent.getParameter("status");
            var SfileName = oEvent.getParameter("item").getFileName();
            if (ostatus === 201 || ostatus === 202 || ostatus === 204) {
                MessageBox.success("Your file Upload Successfully");

            }
            else {
                MessageBox.error("File Uploade Failed Please Contact Support Team");

            }
        },
        onPressCancel: function () {
            history.go(-1);
        },
        OnPressReset: function () {
            this.byId("oIpEmpId").setValue("");
            this.byId("oIpName").setValue("");
            this.byId("oIpDesignation").setValue("");
            this.byId("oIpEmail").setValue("");
            this.byId("oIpSal").setValue("");
            this.byId("oIpStatus").setValue("");
            this.byId("oIpPhone").setValue("");
            this.byId("oIpRating").setValue("");
        },
        onPressAdd: function () {
            this.CertfiModel.getData().aCert.push({
                Empid: "",
                Code: "",
                Name: "",
                Skill: ""
            });
            this.CertfiModel.refresh(true)
        },
        onPressDelete: function (oEvent) {

            var index = oEvent.getSource().getParent().getBindingContextPath().split("/")[2];
            this.CertfiModel.getData().aCert.splice(index, 1);
            this.CertfiModel.refresh(true)
        }

    });
});
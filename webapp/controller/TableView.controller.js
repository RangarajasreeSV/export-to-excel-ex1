sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/ui/export/Spreadsheet"
], (Controller, JSONModel, MessageToast, Spreadsheet) => {
    "use strict";

    return Controller.extend("exporttoexcelex1.controller.TableView", {
        onInit() {
            var oView = this.getOwnerComponent();
            var oDataModel = new JSONModel();
            var oData = {
                modelData: [
                    {
                        "Name": "Raghu",
                        "Department": "Finance",
                        "BuiAddress": "Hyderabad",
                        "Phone": "+919234521532",
                        "Editable": false
                    },
                    {
                        "Name": "Mani",
                        "Department": "Technology",
                        "BuiAddress": "Bangalore",
                        "Phone": "+919234523423",
                        "Editable": false
                    },
                    {
                        "Name": "Krishna Priya",
                        "Department": "Technology",
                        "BuiAddress": "Hyderabad",
                        "Phone": "+919434345226",
                        "Editable": false
                    },
                    {
                        "Name": "Ester",
                        "Department": "Finance",
                        "BuiAddress": "Chennai",
                        "Phone": "+91945345226",
                        "Editable": false
                    },
                    {
                        "Name": "Niraj",
                        "Department": "Finance",
                        "BuiAddress": "Hyderabad",
                        "Phone": "+91945345226",
                        "Editable": false
                    }
                ]
            }


            oDataModel.setData(oData);
            oView.setModel(oDataModel);
        },
        onExcelExport: async function (oEvent) {
            //  "sap/ui/export/Spreadsheet" is the library that has been used here
            var oTable = this.byId("exportTable");
            // get Rows of the Table
            var oBinding = oTable.getBinding("rows");
            // get Columns of the Table and get the Header labels and Property values 
            var aCols = oTable.getColumns().map(function (oColumn) {
                var sProperty = oColumn.getSortProperty();
                if (!sProperty) {
                    var oTemplate = oColumn.getTemplate();
                    sProperty = oTemplate && oTemplate.getBindingPath("text");
                }
                return {
                    label: oColumn.getLabel().getText(),
                    property: sProperty,
                    type: "String"
                };
            });
            var iLength = oBinding.getLength();
            // getting Data of the Table
            // use getContexts() for odata V2
            // use requestContexts() for odata v4
            var aContexts = await oBinding.getContexts(0, iLength);
            var aData = aContexts.map(function (oContext) {
                return oContext.getObject();
            });
            // settings for the Spreadsheet
            var oSettings = {
                workbook: {
                    columns: aCols,
                },
                dataSource: aData,
                fileName: "Exported Data.xlsx",
                worker: false
            };
            // getting new Spreadsheet object and binding the settings
            var oSpreadsheet = new Spreadsheet(oSettings);
            oSpreadsheet.build().then(function () {
                MessageToast.show("Exported excel data successfully ...");
            }).finally(function () {
                oSpreadsheet.destroy();
            })
        },
      
    });
});
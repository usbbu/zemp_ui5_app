/*global QUnit*/

sap.ui.define([
	"com/emp/zempui5app/controller/Emp.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Emp Controller");

	QUnit.test("I should test the Emp controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});

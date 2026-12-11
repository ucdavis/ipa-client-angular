import './addLineItem.css';

let addLineItem = function ($rootScope, BudgetActions) {
	return {
		restrict: 'E',
		template: require('./addLineItem.html'),
		replace: true,
		scope: {
			state: '<',
			isVisible: '=',
			lineItemToEdit: '<?'
		},
		link: function (scope) {
			scope.newLineItem = {};

			if (scope.lineItemToEdit) {
				scope.newLineItem = angular.copy(scope.lineItemToEdit); // eslint-disable-line no-undef
			}

			scope.newLineItem.categoryDescription = scope.newLineItem.categoryDescription || "Select a category";

			// Validates the form and builds a custom message for the user
			scope.isFormValid = function() {
				scope.formValidationErrorMessage = "";
				if (!(scope.newLineItem.lineItemCategoryId) || scope.newLineItem.lineItemCategoryId == 0) {
					scope.formValidationErrorMessage += " You must select a category.";
				}

				if (!(scope.newLineItem.description) || scope.newLineItem.description.length < 1) {
					scope.formValidationErrorMessage += " You must add a description.";
				}

				if (scope.formValidationErrorMessage.length > 0) {
					return false;
				}

				return true;
			};


			scope.selectLineItemCategory = function(category) {
				scope.newLineItem.lineItemCategoryId = category.id;
				scope.newLineItem.categoryDescription = category.description;

				if (!scope.canLinkCourse()) {
					scope.selectSectionGroupCost();
				}
			};

			// Not tied to a course: 8. Additional Funds From Dean's Office (tracked in Smartsheet),
			// 10. Approved FTE Budget, 11. Funds Not in LXXX002
			var unlinkableCategoryIds = [8, 10, 11];

			scope.canLinkCourse = function() {
				return scope.newLineItem.lineItemCategoryId > 0 && !unlinkableCategoryIds.includes(scope.newLineItem.lineItemCategoryId);
			};

			// A course can be linked to only one lineItem
			scope.isCourseAvailable = function(sectionGroupCost) {
				return !sectionGroupCost.linkedLineItemId || sectionGroupCost.linkedLineItemId == scope.newLineItem.id;
			};

			scope.selectSectionGroupCost = function(sectionGroupCost) {
				scope.newLineItem.sectionGroupCostId = sectionGroupCost ? sectionGroupCost.id : null;
				scope.newLineItem.sectionGroupCostDescription = sectionGroupCost ? sectionGroupCost.linkDescription : null;
			};

			scope.selectLineItemTerm = function (term) {
				if (term === undefined) {
					scope.newLineItem.termCode = null;
					scope.newLineItem.termDescription = "All";
				} else {
					scope.newLineItem.termCode = term.id;
					scope.newLineItem.termDescription = term.description;
				}
			};

			scope.selectLineItemType = function(type) {
				scope.newLineItem.lineItemTypeId = type.id;
				scope.newLineItem.typeDescription = type.description;
			};

			scope.submitLineItemForm = function () {
				scope.newLineItem.budgetScenarioId = scope.state.selectedBudgetScenario.id;
				if (scope.lineItemToEdit && scope.lineItemToEdit.id > 0) {
					BudgetActions.updateLineItem(scope.newLineItem, scope.state.selectedBudgetScenario.id);
				} else {
					BudgetActions.createLineItem(scope.newLineItem, scope.state.selectedBudgetScenario.id, "Saved line item");
				}
			};

			scope.close = function() {
				scope.isVisible = false;
			};
		} // end link
	};
};

export default addLineItem;

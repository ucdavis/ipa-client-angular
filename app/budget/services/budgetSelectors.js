/*
	Selectors are pure javascript functions that translate the normalized state into nested objects for the view
*/
class BudgetSelectors {
  constructor () {
    return {
      // Generate list of budget scenarios to display in the dropdown selector
      generateBudgetScenarios: function (budgetScenarios) {
        let budgetScenarioList = budgetScenarios.ids.map(function(budgetScenarioId) {
          return budgetScenarios.list[budgetScenarioId];
        });

        return budgetScenarioList;
      },
      generateLineItemCategories: function (lineItemCategories) {
        let lineItemCategoryList = [];

        // Kept for older line items but no longer used for new funds:
        // 3. Class Cancelled - Funds no longer needed, 4. Range Adjustment Funds, 9. Funds not in GENT Account
        const inactiveLineItemCategoryIds = [3, 4, 9];

        lineItemCategories.ids.forEach(function (lineItemCategoryId) {
          if (inactiveLineItemCategoryIds.includes(lineItemCategoryId)) { return; }
          lineItemCategoryList.push(lineItemCategories.list[lineItemCategoryId]);
        });

        return lineItemCategoryList;
      },
      generateLineItemTypes: function (lineItemTypes) {
        let lineItemTypeList = [];

        // Kept for older line items but no longer used for new funds: 7. Ladder Faculty, 8. Lecturer SOE
        const inactiveLineItemTypeIds = [7, 8];

        lineItemTypes.ids.forEach(function (lineItemTypeId) {
          if (inactiveLineItemTypeIds.includes(lineItemTypeId)) { return; }
          lineItemTypeList.push(lineItemTypes.list[lineItemTypeId]);
        });

        return lineItemTypeList;
      },
      generateSelectedBudgetScenario: function (budgetScenarios, ui) {
        return budgetScenarios.list[ui.selectedBudgetScenarioId];
      }
    };
  }
}

BudgetSelectors.$inject = [];

export default BudgetSelectors;

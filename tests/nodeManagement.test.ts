import {test, expect} from '../fixtures/nodemanagement.fixture'
import {NODE_MANAGEMENT_DATA, UPDATED_NODE_MANAGEMENT_DATA} from "../test-data/nodemanagement.testdata";
import {NodePanel} from "../components/NodePanel";
import {ConfirmationModal} from "../components/ConfirmationModal";

test.describe('Node Management Tests', () => {
    test.describe('Create Node tests', () => {
        test.describe('Positive tests', () => {
            test('should create new node', async ({nodeManagementPage, page}) => {
                await nodeManagementPage.clickCreateNewRecord();

                const newNodeManagementPanel = new NodePanel(page.locator("#details_panel"));

                const nodeData = Object.entries(NODE_MANAGEMENT_DATA);
                for (const [param, value] of nodeData) {
                    await newNodeManagementPanel.details.setParameter(param, value);
                }

                await newNodeManagementPanel.clickNodeButton("Create");

                const updateNodePanel = new NodePanel(page.locator("#root"));

                for (const [param, value] of nodeData) {
                    await expect(updateNodePanel.details.getInput(param)).toHaveValue(value);
                }
            });
        });

        test.describe('Negative tests', () => {
            test('should not create duplicate node', async ({nodeManagementPage, page}) => {
                await nodeManagementPage.clickCreateNewRecord();

                const newNodeManagementPanel = new NodePanel(page.locator("#details_panel"));

                const nodeData = Object.entries(NODE_MANAGEMENT_DATA);
                for (const [param, value] of nodeData) {
                    await newNodeManagementPanel.details.setParameter(param, value);
                }

                await newNodeManagementPanel.clickNodeButton("Create");

                const updateNodePanel = new NodePanel(page.locator("#root"));

                for (const [param, value] of nodeData) {
                    await expect(updateNodePanel.details.getInput(param)).toHaveValue(value);
                }
            });
        });
    });

    test.describe('Update Node tests', () => {
        test('should update existing node', async ({createdNode, page}) => {
            await createdNode.page.searchByText(createdNode.nodeName);
            await page.getByRole("link", {name: createdNode.nodeName}).click();

            const updateNodePanel = new NodePanel(page.locator("#root"));

            const nodeData = Object.entries(UPDATED_NODE_MANAGEMENT_DATA);
            for (const [param, value] of nodeData) {
                await updateNodePanel.details.setParameter(param, value);
            }

            await updateNodePanel.clickNodeButton("Update");

            const confirmationModal = new ConfirmationModal(page.getByRole("dialog"));
            await confirmationModal.clickButton("Update");

            await createdNode.page.goBackToList();
            await page.getByRole("link", {name: createdNode.nodeName}).click();

            for (const [param, value] of nodeData) {
                await expect(updateNodePanel.details.getInput(param)).toHaveValue(value);
            }
        });
    });

    test.describe('Delete Node tests', () => {
        test('should delete existing node by inline table button', async ({createdNode, page}) => {

        });

        test('should delete existing node by selecting the record in the table', async ({createdNode, page}) => {
            await createdNode.page.searchByText(createdNode.nodeName);

        });


    });

});
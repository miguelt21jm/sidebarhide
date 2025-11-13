import * as vscode from 'vscode';

export function activate(extensionContext: vscode.ExtensionContext): void {
	console.log('Sidebar Hide extension is now active!');

	const activeTextEditorChangeSubscription =
		vscode.window.onDidChangeActiveTextEditor(handleActiveTextEditorChange);

	extensionContext.subscriptions.push(activeTextEditorChangeSubscription);
}

function handleActiveTextEditorChange(activeTextEditor: vscode.TextEditor | undefined): void {
	if (!activeTextEditor) {
		return;
	}

	hidePrimarySidebarIfEditorIsFocused();
}

function hidePrimarySidebarIfEditorIsFocused(): void {
	vscode.commands.executeCommand('workbench.action.closeSidebar');
}

export function deactivate(): void {
}

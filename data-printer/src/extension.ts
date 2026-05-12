import * as vscode from 'vscode';

function printData(data: unknown, source = 'unknown'): void {
  console.log('[Data Printer]', {
    timestamp: new Date().toISOString(),
    source,
    data: typeof data === 'function' ? (data as () => unknown)() : data
  });
}

export function activate(context: vscode.ExtensionContext): { printData: typeof printData } {
  context.subscriptions.push(
    vscode.commands.registerCommand('dataPrinter.printData', (data: unknown, source = 'command') => {
      printData(data, source);
    })
  );

  return {
    printData
  };
}

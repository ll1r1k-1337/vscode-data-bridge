import * as vscode from 'vscode';

const PRINTER_EXTENSION_ID = 'demo.data-printer';
const sampleData = () => ({
  event: 'sample-event',
  count: 3,
  meta: {
    origin: 'data-parser',
    tags: ['demo', 'api']
  }
});

interface DataPrinterApi {
  printData(data: unknown, source?: string): void;
}

async function sendParsedDataViaApi(): Promise<void> {
  const printer = vscode.extensions.getExtension<DataPrinterApi>(PRINTER_EXTENSION_ID);

  if (!printer) {
    throw new Error(`Extension '${PRINTER_EXTENSION_ID}' is not available.`);
  }

  const api = printer.isActive ? printer.exports : await printer.activate();

  api.printData(sampleData, 'parser-api');
  vscode.window.showInformationMessage('Sample data function sent via Data Printer API.');
}

async function sendParsedDataViaCommand(): Promise<void> {
  await vscode.commands.executeCommand('dataPrinter.printData', sampleData, 'parser-command');
  vscode.window.showInformationMessage('Sample data function sent via Data Printer command.');
}

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand('dataParser.sendParsedDataViaApi', sendParsedDataViaApi),
    vscode.commands.registerCommand('dataParser.sendParsedDataViaCommand', sendParsedDataViaCommand)
  );
}

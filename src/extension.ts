import * as vscode from 'vscode';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {

    const provider = new BrainrotViewProvider(context);

    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(
            "brainrotView",
            provider
        )
    );
}

class BrainrotViewProvider implements vscode.WebviewViewProvider {

    constructor(private context: vscode.ExtensionContext) {}

    resolveWebviewView(webviewView: vscode.WebviewView) {

        const webview = webviewView.webview;

        webview.options = {
            enableScripts: true,
            localResourceRoots: [
                vscode.Uri.file(
                    path.join(this.context.extensionPath, "media")
                )
            ]
        };

        webview.html = this.getHTML(webview);
    }

    private getHTML(webview: vscode.Webview): string {

        const mediaPath = (file: string) =>
            webview.asWebviewUri(
                vscode.Uri.file(
                    path.join(this.context.extensionPath, "media", file)
                )
            );

        return `
        <html>
        <body style="margin:0;background:#111;color:white;font-family:sans-serif">

            <select id="selector" style="width:100%">
                <option value="subway">Subway Surfers</option>
                <option value="minecraft">Minecraft</option>
                <option value="fireplace">Fireplace</option>
                <option value="ocean">Ocean</option>
            </select>

            <video id="vid" width="100%" autoplay muted loop></video>

            <script>
                const video = document.getElementById('vid');
                const selector = document.getElementById('selector');

                const sources = {
                    subway: "${mediaPath("subway.mp4")}",
                    minecraft: "${mediaPath("minecraft.mp4")}",
                    fireplace: "${mediaPath("fireplace.mp4")}",
                    ocean: "${mediaPath("ocean.mp4")}"
                };

                function loadVideo(name){
                    video.src = sources[name];
                    video.play();
                }

                selector.addEventListener("change", () => {
                    loadVideo(selector.value);
                });

                loadVideo("subway");
            </script>

        </body>
        </html>`;
    }
}

export function deactivate() {}

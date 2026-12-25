pipeline {
    agent any

    triggers {
        githubPush()
    }

    tools {
        nodejs 'node24'
    }

    options {
        disableConcurrentBuilds()
        timeout(time: 15, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '20'))
    }

    environment {
        DEPLOY_USER = 'deploy'
        DEPLOY_HOST = 'mediadeck-dev.internal'
        DEPLOY_PORT = '22'
        DEPLOY_PATH = '/opt/mediadeck-dev'
        SERVICE_NAME = 'mediadeck.service'
        VITE_APP_ENV = 'development'
        DOTNET_CLI_TELEMETRY_OPTOUT = '1'
        DOTNET_NOLOGO = 'true'
    }

    stages {
        stage('Check Tools') {
            steps {
                withDotNet(sdk: '.NET10') {
                    sh '''#!/usr/bin/env bash
                        set -euo pipefail
                        node -v
                        npm -v
                        dotnet --version
                        if command -v rsync >/dev/null 2>&1; then
                            rsync --version | sed -n '1p'
                        else
                            echo "rsync not found on Jenkins agent; will deploy via scp + tar."
                        fi
                    '''
                }
            }
        }

        stage('Build Frontend') {
            steps {
                dir('frontend') {
                    sh '''#!/usr/bin/env bash
                        set -euo pipefail
                        npm ci
                        npm run build
                    '''
                }
            }
        }

        stage('Publish Backend') {
            steps {
                withDotNet(sdk: '.NET10') {
                    sh '''#!/usr/bin/env bash
                        set -euo pipefail
                        rm -rf publish
                        dotnet publish backend/MediaDeckSite.csproj -c Release -o publish
                    '''
                }
            }
        }

        stage('Generate appsettings.json') {
            steps {
                withCredentials([
                    string(credentialsId: 'mediadeck-dev-db-connection', variable: 'DB_CONNECTION'),
                    string(credentialsId: 'mediadeck-dev-slack-bot-token', variable: 'SLACK_BOT_TOKEN'),
                    string(credentialsId: 'mediadeck-dev-slack-channel-id', variable: 'SLACK_CHANNEL_ID'),
                ]) {
                    sh '''#!/usr/bin/env bash
                        set -euo pipefail
                        if [ -z "${DB_CONNECTION:-}" ]; then
                            echo "Missing required credential: mediadeck-dev-db-connection" >&2
                            exit 1
                        fi
                        node -e '
const fs = require("node:fs");
const config = {
  Logging: {
    LogLevel: {
      Default: "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  AllowedHosts: "*",
  ConnectionStrings: {
    DefaultConnection: process.env.DB_CONNECTION
  },
  Slack: {
    BotToken: process.env.SLACK_BOT_TOKEN || "",
    ChannelId: process.env.SLACK_CHANNEL_ID || ""
  },
  Turnstile: {
    SiteKey: process.env.TURNSTILE_SITE_KEY || "",
    SecretKey: process.env.TURNSTILE_SECRET_KEY || ""
  }
};
fs.writeFileSync("publish/appsettings.json", JSON.stringify(config, null, 2) + String.fromCharCode(10), { mode: 0o600 });
'
                        chmod 600 publish/appsettings.json
                    '''
                }
            }
        }

        stage('Deploy to Dev Server') {
            steps {
                withCredentials([
                    sshUserPrivateKey(
                        credentialsId: '02c7532f-3df9-4393-bddb-eca365b6fef9',
                        keyFileVariable: 'SSH_KEY'
                    )
                ]) {
                    sh '''#!/usr/bin/env bash
                        set -euo pipefail
                        mkdir -p "${HOME}/.ssh"
                        chmod 700 "${HOME}/.ssh"

                        SSH_CMD=(ssh -i "${SSH_KEY}" -p "${DEPLOY_PORT}" -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o BatchMode=yes)

                        if command -v rsync >/dev/null 2>&1; then
                            export RSYNC_RSH="ssh -i '${SSH_KEY}' -p ${DEPLOY_PORT} -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o BatchMode=yes"
                            rsync -avz --delete publish/ "${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}/"
                        else
                            ARCHIVE_PATH="$(mktemp /tmp/mediadeck-publish.XXXXXX.tar.gz)"
                            trap 'rm -f "${ARCHIVE_PATH}"' EXIT
                            tar -C publish -czf "${ARCHIVE_PATH}" .
                            REMOTE_ARCHIVE="/tmp/mediadeck-publish-${BUILD_NUMBER:-0}.tar.gz"
                            scp -i "${SSH_KEY}" -P "${DEPLOY_PORT}" -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o BatchMode=yes "${ARCHIVE_PATH}" "${DEPLOY_USER}@${DEPLOY_HOST}:${REMOTE_ARCHIVE}"
                            "${SSH_CMD[@]}" "${DEPLOY_USER}@${DEPLOY_HOST}" bash -s -- "${REMOTE_ARCHIVE}" "${DEPLOY_PATH}" <<'REMOTE_EOF'
set -euo pipefail
REMOTE_ARCHIVE="$1"
DEPLOY_PATH="$2"
TMP_DIR="$(mktemp -d /tmp/mediadeck-dev.XXXXXX)"
trap 'rm -rf "${TMP_DIR}" "${REMOTE_ARCHIVE}"' EXIT
tar -xzf "${REMOTE_ARCHIVE}" -C "${TMP_DIR}"
if command -v rsync >/dev/null 2>&1; then
    rsync -a --delete "${TMP_DIR}/" "${DEPLOY_PATH}/"
else
    find "${DEPLOY_PATH}" -mindepth 1 -maxdepth 1 -exec rm -rf {} +
    cp -a "${TMP_DIR}/." "${DEPLOY_PATH}/"
fi
REMOTE_EOF
                        fi

                        "${SSH_CMD[@]}" "${DEPLOY_USER}@${DEPLOY_HOST}" "sudo systemctl restart ${SERVICE_NAME}"
                        "${SSH_CMD[@]}" "${DEPLOY_USER}@${DEPLOY_HOST}" "curl -fsS --retry 10 --retry-delay 1 --retry-connrefused http://127.0.0.1:5001/api/health"
                        echo ""
                    '''
                }
            }
        }
    }

    post {
        always {
            sh '''#!/usr/bin/env bash
                set -euo pipefail
                rm -f publish/appsettings.json
            '''
        }
        failure {
            slackSend(
                channel: 'G016QPXM4DR',
                color: 'danger',
                message: "MediaDeckSite(Dev)のデプロイに失敗しました。\n${env.BUILD_URL}"
            )
        }
    }
}

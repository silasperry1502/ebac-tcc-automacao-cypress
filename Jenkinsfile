pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Baixando código do repositório...'
                checkout scm
            }
        }

        stage('Instalar dependências') {
            steps {
                echo 'Instalando dependências do projeto...'
                bat 'npm install'
            }
        }

        stage('Executar testes Cypress') {
            steps {
                echo 'Executando testes automatizados com Cypress...'
                bat 'npx cypress run'
            }
        }
    }

    post {
        always {
            echo 'Pipeline finalizada.'
        }

        success {
            echo 'Testes executados com sucesso.'
        }

        failure {
            echo 'Falha na execução dos testes automatizados.'
        }
    }
}
pipeline {
  agent any

  tools {
    nodejs 'nodejs'
  }

  stages {
    stage('VM Node Version') {
      steps {
        sh '''
          node -v
          npm -v
        '''
      }
    }

    stage('Installing Dependencies') {
      steps {
        sh 'npm install --no-audit'
      }
    }

    stage('NPM Dependency Audit') {
      steps {
        sh '''
          npm audit --audit-level=critical
          echo $?
        '''
      }
    }

    stage('OWASP Dependency Check') {
      steps {
        dependencyCheck additionalArguments: '''
          --scan ./
          --out ./
          --format 'ALL'
          --prettyPrint
        ''', odcInstallation: 'owasp'
      }
   }


    
  } //stages end
}//pipleine end

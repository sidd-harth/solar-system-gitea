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


    
  } //stages end
}//pipleine end

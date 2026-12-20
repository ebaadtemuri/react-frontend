pipeline {
  agent any

  environment {
    IMAGE = 'ebaadtemuri/react-frontend'
    TAG   = "${env.BUILD_NUMBER}"
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Install and Test') {
      steps {
        sh 'npm ci'
        sh 'npm test'
      }
      post {
        always { junit testResults: 'test-results/junit.xml', allowEmptyResults: false }
      }
    }

    stage('Build Image') {
      steps {
        sh 'docker build -t $IMAGE:$TAG -t $IMAGE:latest .'
      }
    }

    stage('Push Image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh 'echo $DH_PASS | docker login -u $DH_USER --password-stdin'
          sh 'docker push $IMAGE:$TAG'
          sh 'docker push $IMAGE:latest'
        }
      }
    }

    stage('Deploy') {
      steps {
        sh '''
          docker rm -f frontend || true
          docker run -d --name frontend -p 8090:80 $IMAGE:latest
        '''
      }
    }
  }

  post {
    failure { echo 'Pipeline failed: deployment skipped' }
    always  { sh 'docker logout || true' }
  }
}

const request = require('supertest');
const { expect } = require('chai');
const app = require('../server');

describe('SIT725 Task 6.2D - Testing Suite', function() {
    
    // TEST CASE 1: Test home page route
    describe('Test Case 1: Home Page Route', function() {
        it('should return status 200 and HTML content for home page', function(done) {
            request(app)
                .get('/')
                .expect(200)
                .expect('Content-Type', /html/)
                .end(function(err, res) {
                    if (err) return done(err);
                    expect(res.text).to.include('SIT725');
                    done();
                });
        });
    });

    // TEST CASE 2: Test greeting API
    describe('Test Case 2: Greeting API', function() {
        it('should return a greeting message with status 200', function(done) {
            request(app)
                .get('/api/greeting')
                .expect(200)
                .expect('Content-Type', /json/)
                .end(function(err, res) {
                    if (err) return done(err);
                    expect(res.body).to.have.property('message');
                    expect(res.body.message).to.equal('Hello from SIT725!');
                    expect(res.body).to.have.property('timestamp');
                    done();
                });
        });
    });

    // TEST CASE 3: Test calculator API - Addition
    describe('Test Case 3: Calculator API - Addition Operation', function() {
        it('should correctly add two numbers', function(done) {
            request(app)
                .post('/api/calculate')
                .send({ num1: '10', num2: '5', operation: 'add' })
                .expect(200)
                .expect('Content-Type', /json/)
                .end(function(err, res) {
                    if (err) return done(err);
                    expect(res.body).to.have.property('result');
                    expect(res.body.result).to.equal(15);
                    expect(res.body.operation).to.equal('add');
                    done();
                });
        });
    });

    // TEST CASE 4: Test calculator API - Division by zero
    describe('Test Case 4: Calculator API - Division by Zero Error', function() {
        it('should return error when dividing by zero', function(done) {
            request(app)
                .post('/api/calculate')
                .send({ num1: '10', num2: '0', operation: 'divide' })
                .expect(400)
                .expect('Content-Type', /json/)
                .end(function(err, res) {
                    if (err) return done(err);
                    expect(res.body).to.have.property('error');
                    expect(res.body.error).to.equal('Cannot divide by zero');
                    done();
                });
        });
    });

    // BONUS TEST CASE 5: Test students API
    describe('Bonus Test Case 5: Students API', function() {
        it('should return list of students with status 200', function(done) {
            request(app)
                .get('/api/students')
                .expect(200)
                .expect('Content-Type', /json/)
                .end(function(err, res) {
                    if (err) return done(err);
                    expect(res.body).to.have.property('students');
                    expect(res.body.students).to.be.an('array');
                    expect(res.body.count).to.equal(3);
                    done();
                });
        });
    });

    // BONUS TEST CASE 6: Test invalid operation
    describe('Bonus Test Case 6: Calculator API - Invalid Operation', function() {
        it('should return error for invalid operation', function(done) {
            request(app)
                .post('/api/calculate')
                .send({ num1: '10', num2: '5', operation: 'modulus' })
                .expect(400)
                .end(function(err, res) {
                    if (err) return done(err);
                    expect(res.body).to.have.property('error');
                    expect(res.body.error).to.include('Invalid operation');
                    done();
                });
        });
    });
});
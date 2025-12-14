import React, {Component} from 'react';
import {Link} from 'react-router-dom';
import { connect } from 'react-redux';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import MyTextInput from './MyTextInput';
import {auth} from '../../redux/actionCreators';
import {Alert, Spinner} from 'reactstrap';
import axios from 'axios';

const mapStateToProps = state => {
    return {
        token: state.token,
        userId: state.userId,
        authLoading: state.authLoading,
        authFailedMessage: state.authFailedMessage,
        emailVarificationMsg: state.emailVarificationMsg,
        emailVarificationErrorMsg: state.emailVarificationErrorMsg
    }
}

const mapDispatchToProps = dispatch => {
    return {
        auth: userData => dispatch(auth(userData, 'login'))
    }
}

class Login extends Component {
    state = {
        emailVarificationLoading: false,
        emailVarificationSuccess: false,
        emailVarificationError: false
    }

    componentDidMount() {
        if(this.props.location.search) {
            this.setState({
                emailVarificationLoading: true
            });

            // Parse query parameters
            const params = new URLSearchParams(this.props.location.search);
            const mode = params.get('mode');
            const oobCode = params.get('oobCode');
            
            if (mode === 'verifyEmail' && oobCode) {
                // Use the API key from environment variable
                const apiKey = process.env.REACT_APP_API_KEY;
                
                axios.post(`https://identitytoolkit.googleapis.com/v1/accounts:update?key=${apiKey}`, {
                    "oobCode": oobCode
                })
                .then(response => {
                    console.log(response);
                    this.setState({
                        emailVarificationSuccess: true,
                        emailVarificationLoading: false,
                        emailVarificationError: false
                    });
                })
                .catch(error => {
                    console.log(error);
                    this.setState({
                        emailVarificationLoading: false,
                        emailVarificationError: true
                    });
                });
            }
        }
    }

    render() {
        console.log(this.props.authFailedMessage);
        console.log(this.state);

        return (
            <div style={{margin: "0 auto", padding: "20px", width: "700px"}}>
                {this.state.emailVarificationLoading && (
                    <Alert color="info">
                        Please wait! Verifying your account...&nbsp;<Spinner size="sm" color="success" />
                    </Alert>
                )}
                {this.state.emailVarificationSuccess && (
                    <Alert color="success">
                        <b>Your email has been verified!</b><br/>
                        You can now sign in with your new account
                    </Alert>
                )}
                {this.state.emailVarificationError && (
                    <Alert color="danger">
                        <b>Verification failed</b><br/>
                        The verification link may be expired or invalid. Please try requesting a new verification email.
                    </Alert>
                )}
                
                <h3 className="text-center text-success my-5">Login to join/create classes</h3>
                {this.props.emailVarificationMsg && <Alert color="warning">{this.props.emailVarificationMsg}</Alert>}
                {this.props.emailVarificationErrorMsg && <Alert color="warning">{this.props.emailVarificationErrorMsg}</Alert>}
                {this.props.authFailedMessage !== '' && <Alert color="warning">{this.props.authFailedMessage}</Alert>}
                
                <Formik
                    initialValues={{
                        email: '',
                        password: '',
                    }}
                    validationSchema={Yup.object({
                        email: Yup.string()
                            .email('Invalid email address')
                            .required('Required'),
                        password: Yup.string().required('Password is required'),
                    })}
                    onSubmit={(values, { setSubmitting }) => {
                        this.props.auth(values);
                    }}
                >
                    <Form>
                        <MyTextInput
                            label="Email Address"
                            name="email"
                            type="email"
                            placeholder="jane@formik.com"
                        />

                        <MyTextInput
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="Type a password"
                        />
                
                        <button type="submit" className="btn btn-sm btn-primary mr-3">Submit</button>
                        {this.props.authLoading && <Spinner color="success" />}
                        <span>Don't have an account?
                            Signup <Link to="/signup">here!</Link>
                        </span>
                    </Form>
                </Formik>
            </div>
        )
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Login);
import React, { useState } from 'react';
import { Form, Button, Container } from 'react-bootstrap';




function Feedback() {

    const [feedback, setFeedback] = useState({
        rating: 0,
        comment: '',
        email: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFeedback(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Feedback submitted:', feedback);
        setSubmitted(true);
        // Add API call here: axios.post('/api/feedback', feedback)
    };

    if (submitted) {
        return (
            <Container className="mt-5 text-center">
                <Alert variant="success">
                    Thank you for your feedback!
                </Alert>
            </Container>
        );
    }

    return (
        <div>
            <Container className="mt-5" style={{ maxWidth: '600px' }}>
                <h2 className="mb-4 text-center">Give Us Your Feedback</h2>
                <Form onSubmit={handleSubmit}>

                    <Form.Group className="mb-4">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="name"
                            value={feedback.email}
                            onChange={handleChange}
                            placeholder="Name"
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            name="email"
                            value={feedback.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Rating (1-5)</Form.Label>
                        <Form.Control
                            as="select"
                            name="rating"
                            value={feedback.rating}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select rating</option>
                            <option value="1">1 - Poor</option>
                            <option value="2">2 - Fair</option>
                            <option value="3">3 - Good</option>
                            <option value="4">4 - Very Good</option>
                            <option value="5">5 - Excellent</option>
                        </Form.Control>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Your Feedback</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            name="comment"
                            value={feedback.comment}
                            onChange={handleChange}
                            placeholder="What can we improve?"
                            required
                        />
                    </Form.Group>

                    <div className="d-grid">
                        <Button variant="primary" type="submit" size="lg">
                            Submit
                        </Button>
                    </div>
                </Form>
            </Container>
        </div>
    );
};

export default Feedback

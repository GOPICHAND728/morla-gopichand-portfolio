import json
from django.test import TestCase
from django.urls import reverse
from .models import ContactMessage


class PortfolioApiTests(TestCase):
    def test_health_endpoint(self):
        response = self.client.get(reverse('api-health'))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['backend'], 'Django')

    def test_portfolio_endpoint(self):
        response = self.client.get(reverse('api-portfolio'))
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data['fullName'], 'Morla Gopichand')
        self.assertIn('React.js', data['skills'])
        self.assertIn('Django', data['skills'])

    def test_contact_submit_valid(self):
        payload = {
            'name': 'Recruiter',
            'email': 'recruiter@example.com',
            'message': 'Interested in discussing a Python Developer role.',
        }
        response = self.client.post(
            reverse('api-contact'),
            data=json.dumps(payload),
            content_type='application/json',
        )
        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.json()['success'])
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_contact_submit_invalid_email(self):
        payload = {
            'name': 'Test',
            'email': 'not-an-email',
            'message': 'Hello',
        }
        response = self.client.post(
            reverse('api-contact'),
            data=json.dumps(payload),
            content_type='application/json',
        )
        self.assertEqual(response.status_code, 400)
        self.assertIn('email', response.json()['errors'])

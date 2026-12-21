import { FunctionComponent } from 'react';
import ContactForm from '../components/contact-form';
import Hero from '../components/hero';
import Meta from '../components/meta';
import Layout from '../layout/layout';

const ContactFormPage: FunctionComponent = function () {
  return (
    <Layout footerBanner='newsletter'>
      <Meta
        title="Contact Mockoon's team"
        description='For all non-support inquiries (your Mockoon Pro subscription, sponsoring, etc.) you can contact us using our contact form. We will get back to you shortly'
      />

      <Hero
        title='Contact <span class="text-primary">us</span>'
        subtitle='For all non-support inquiries (your Mockoon Pro subscription, sponsoring, etc.), please contact us using the form below'
      />
      <section
        id='form'
        className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'
      >
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-7'>
              <div className='card border border-gray-300 bg-white shadow-sm p-5 p-md-6'>
                <p className='fs-sm text-gray-700 text-center mb-5'>
                  Send an email directly to{' '}
                  <a href='mailto:team@mockoon.com' className='fw-semibold'>
                    team@mockoon.com
                  </a>{' '}
                  or fill out the form below.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactFormPage;

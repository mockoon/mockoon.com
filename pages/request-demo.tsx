import { FunctionComponent } from 'react';
import ContactForm from '../components/contact-form';
import Hero from '../components/hero';
import Meta from '../components/meta';
import Layout from '../layout/layout';

const RequestDemo: FunctionComponent = function () {
  return (
    <Layout footerBanner='contact'>
      <Meta
        title='Request a Mockoon Pro demo'
        description='Book a demo with our team to see how Mockoon Pro can help you streamline your API development workflows'
      />

      <Hero
        title='Request a <span class="text-primary">demo</span>'
        subtitle='Book a demo with our team to see how Mockoon Pro can help you streamline your API development workflows'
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
                  Tell us about your API development challenges and your team's
                  needs. We will get back to you shortly to arrange a
                  personalized demo.
                </p>
                <ContactForm
                  isCompanyRequired
                  submitButtonLabel='Request a demo'
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RequestDemo;

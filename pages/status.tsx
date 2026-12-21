import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { FunctionComponent } from 'react';
import Hero from '../components/hero';
import Meta from '../components/meta';
import Spinner from '../components/spinner';
import Layout from '../layout/layout';

const incidents: {
  title: string;
  desc: string;
  dateStart: string;
  dateEnd: string;
  status: 'planned' | 'inprogress' | 'resolved';
}[] = [
  {
    title: 'All services - Scheduled downtime for v9.12.0 release',
    desc: 'All services will be restarted for the deployment of v9.12.0. The downtime is expected to last less than 15 minutes for each service.<br>Update (15:15 UTC): All services have been successfully updated to v9.12.0. We thank you for your patience during this deployment.',
    dateStart: '2026-12-21T14:15:00Z',
    dateEnd: '2026-12-21T15:15:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime for v9.11.0 release',
    desc: 'All services will be restarted for the deployment of v9.11.0. The downtime is expected to last less than 15 minutes for each service.<br>Update (08:47 UTC): All services have been successfully updated to v9.11.0. We thank you for your patience during this deployment.',
    dateStart: '2026-12-04T08:00:00Z',
    dateEnd: '2026-12-04T08:47:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime for v9.10.0 release',
    desc: 'All services will be restarted for the deployment of v9.10.0. The downtime is expected to last less than 15 minutes for each service.<br>Update (08:40 UTC): All services have been successfully updated to v9.10.0. We thank you for your patience during this deployment.',
    dateStart: '2026-10-30T08:00:00Z',
    dateEnd: '2026-10-30T08:40:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime for v9.9.0 release',
    desc: 'All services will be restarted for the deployment of v9.9.0. The downtime is expected to last less than 15 minutes for each service.<br>Update (15:00 UTC): All services have been successfully updated to v9.9.0. We apologize for any inconvenience caused during this deployment.',
    dateStart: '2026-09-16T14:00:00Z',
    dateEnd: '2026-09-16T15:00:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime for v9.8.0 release',
    desc: 'All services will be restarted for the deployment of v9.8.0. The downtime is expected to last less than 15 minutes for each service.<br>Update (09:55 UTC): Update of the sync server has started.<br>Update (10:00 UTC): Update of the sync server is finished.<br>Update (10:00 UTC): Update of the mock instances (EU and US) has started.<br>Update (10:10 UTC): Update of the mock instances (EU and US) is finished.<br>All services have been successfully updated to v9.8.0. We apologize for any inconvenience caused during this deployment.',
    dateStart: '2026-07-31T09:52:00Z',
    dateEnd: '2026-07-31T10:10:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime for v9.7.0 release',
    desc: 'All services will be restarted for the deployment of v9.7.0. The downtime is expected to last less than 15 minutes for each service.<br>Update (09:20 UTC): Update of the sync server has started.<br>Update (09:25 UTC): Update of the sync server is finished.<br>Update (09:25 UTC): Update of the mock instances (EU and US) has started.<br>Update (09:35 UTC): Update of the mock instances (EU and US) is finished.<br>All services have been successfully updated to v9.7.0. We apologize for any inconvenience caused during this deployment.',
    dateStart: '2026-06-19T09:15:00Z',
    dateEnd: '2026-06-19T09:35:00Z',
    status: 'resolved'
  },
  {
    title: 'AI assistant - Short outage following an update',
    desc: 'We deployed an update to our AI assistant that caused a short outage. The issue was quickly identified and resolved. We apologize for the inconvenience.',
    dateStart: '2026-05-26T17:30:00Z',
    dateEnd: '2026-05-26T19:30:00Z',
    status: 'resolved'
  },
  {
    title: 'Deployment - All instances - Routine update',
    desc: 'We are deploying a routine update to all our deploy instances. During this time, affected instances may be temporarily unavailable. The update is expected to last less than 5 minutes per instance. We apologize for the inconvenience.',
    dateStart: '2026-04-14T20:07:00Z',
    dateEnd: '2026-04-14T20:35:00Z',
    status: 'resolved'
  },
  {
    title: 'Deployment instances - post v9.6.0 fix',
    desc: 'All deployments instances are being restarted to apply a fix related to the v9.6.0 release. No downtime is expected.',
    dateStart: '2026-04-01T08:42:00Z',
    dateEnd: '2026-04-01T08:45:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime',
    desc: 'All services will be restarted for the deployment of v9.6.0. The downtime is expected to last less than 15 minutes for each service.<br>Update (07:45 UTC): Update of the sync server has started.<br>Update (07:48 UTC): Update of the sync server is finished.<br>Update (08:05 UTC): Update of the eu-1 instance has started.<br>Update (08:07 UTC): Update of the eu-1 instance is finished.<br>Update (08:11 UTC): Update of the us-1 instance has started.<br>Update (08:13 UTC): Update of the us-1 instance is finished.<br>Update (08:18 UTC): Update of the us-2 instance has started.<br>Update (08:21 UTC): Update of the us-2 instance is finished.<br>All services have been successfully updated to v9.6.0. We apologize for any inconvenience caused during this deployment.',
    dateStart: '2026-04-01T07:30:00Z',
    dateEnd: '2026-04-01T08:22:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime',
    desc: 'All services will be restarted for a routine maintenance. The downtime is expected to last less than 5 minutes for each service. We apologize for the inconvenience.',
    dateStart: '2026-02-13T08:00:00Z',
    dateEnd: '2026-02-13T08:30:00Z',
    status: 'resolved'
  },
  {
    title: 'Deployment - US instances - Routine update',
    desc: 'We are deploying a routine update to all US Cloud instances. During this time, affected instances may be temporarily unavailable. The update is expected to last less than 5 minutes per instance. We apologize for the inconvenience.<br>Update (09:15 UTC): The deployment is in progress.<br>Update (09:40 UTC): The deployment is complete and all instances are back online. We apologize for any inconvenience caused during this deployment.',
    dateStart: '2026-02-03T09:15:00Z',
    dateEnd: '2026-02-03T09:40:00Z',
    status: 'resolved'
  },
  {
    title: 'Deployment - EU instances - Emergency fix',
    desc: 'An emergency fix is being deployed to address an issue affecting some EU Cloud instances. During this time, affected instances may be temporarily unavailable. We apologize for the inconvenience and are working to resolve the issue as quickly as possible.<br>Update (09:00 UTC): The fix has been successfully deployed and all affected instances are back online. We are monitoring the situation closely to ensure everything is working as expected. We apologize for any inconvenience caused during this deployment.',
    dateStart: '2026-01-31T08:50:00Z',
    dateEnd: '2026-01-31T09:00:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime',
    desc: 'All services will be restarted for the deployment of v9.5.0. The downtime is expected to last less than 15 minutes for each service. We apologize for the inconvenience.',
    dateStart: '2026-01-14T07:20:00Z',
    dateEnd: '2026-01-14T08:30:00Z',
    status: 'resolved'
  },
  {
    title: 'Cloud Deployments - US servers - Scheduled migration',
    desc: 'Cloud deployments US servers will be migrated to a new infrastructure to improve performance, reliability and security. During this time, US customers instances will be temporarily unavailable. The migration is expected to last approximately 2 hours for all servers but individual instances downtime should not exceed 30 minutes. We apologize for the inconvenience.<br>Update (07:45 UTC): The migration of server "d1" has started.<br>Update (08:10 UTC): The migration of server "d1" is complete and instances are back online.<br>Update (08:20 UTC): The migration of server "us2" has started.<br>Update (08:45 UTC): The migration of server "us2" is complete and instances are back online.<br>All US servers have been successfully migrated to the new infrastructure. We are monitoring the new setup closely to ensure everything is working as expected. We apologize for any inconvenience caused during this migration.',
    dateStart: '2025-12-09T07:00:00Z',
    dateEnd: '2025-12-09T08:55:00Z',
    status: 'resolved'
  },
  {
    title: 'Incident - Unreachable Cloud instances',
    desc: "Some Cloud instances are currently unreachable. The issue seems to be related to a recent update we did on our infrastructure on 2025-11-24.<br>Update (21:00 UTC): The issue has been identified and a fix is being deployed. Some instances are back online but some may still be unreachable.<br>Update (22:15 UTC): All instances are back online.<br>Post-mortem: The issue was caused by a configuration which wasn't correctly applied to some of the runners during our infrastructure update on 2025-11-24. The runners were initially working and only stopped responding after a subsequent restart. We have put in place additional checks to prevent this from happening again. We are also currently working on an improved deployment system that will reduce the risk of such issues in the future and to include instances statuses to our Cloud customers account pages and internal monitoring.<br>We apologize for the inconvenience.",
    dateStart: '2025-11-27T20:00:00Z',
    dateEnd: '2025-11-27T22:30:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime',
    desc: 'All services will be restarted for a routine maintenance. The downtime is expected to last less than 5 minutes for each service. We apologize for the inconvenience.',
    dateStart: '2025-11-24T09:15:00Z',
    dateEnd: '2025-11-24T09:30:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime',
    desc: 'All services will be restarted for a routine maintenance. The downtime is expected to last less than 5 minutes for each service. We apologize for the inconvenience.',
    dateStart: '2025-11-21T09:00:00Z',
    dateEnd: '2025-11-21T09:45:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Cloudflare Outage',
    desc: 'All services suffered a major outage due to an issue with our DNS/CDN provider, Cloudflare (<a href="https://www.cloudflarestatus.com/incidents/8gmgl950y3h7">Incident</a>).<br>Update (12:20 UTC): The services are intermittently working. We are monitoring the situation closely.<br>Update (14:50 UTC): Services are back to normal.<br>We apologize for the inconvenience.',
    dateStart: '2025-11-18T11:37:00Z',
    dateEnd: '2025-11-18T14:50:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime, v9.4.0 release',
    desc: 'All services will be restarted to apply the v9.4.0 release. The downtime is expected to last less than 10 minutes for each service. We apologize for the inconvenience.',
    dateStart: '2025-10-31T09:00:00Z',
    dateEnd: '2025-10-31T10:00:00Z',
    status: 'resolved'
  },
  {
    title: 'Cloud instances - Scheduled downtime',
    desc: 'Cloud instances will be restarted for a routine maintenance. The downtime is expected to last less than 5 minutes for each instance. We apologize for the inconvenience.',
    dateStart: '2025-10-08T06:00:00Z',
    dateEnd: '2025-10-08T06:30:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime',
    desc: 'All services will be restarted for a routine maintenance. The downtime is expected to last less than 5 minutes for each service. We apologize for the inconvenience.',
    dateStart: '2025-09-20T06:30:00Z',
    dateEnd: '2025-09-20T07:00:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime',
    desc: 'All services will be restarted for a routine maintenance. The downtime is expected to last less than 5 minutes for each service. We apologize for the inconvenience.',
    dateStart: '2025-08-25T07:20:00Z',
    dateEnd: '2025-08-25T08:30:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime, v9.3.0 release',
    desc: 'All services will be restarted to apply the v9.3.0 release. The downtime is expected to last less than 5 minutes for each service. We apologize for the inconvenience.',
    dateStart: '2025-07-01T08:10:00Z',
    dateEnd: '2025-07-01T09:15:00Z',
    status: 'resolved'
  },
  {
    title: 'Google Cloud outage - Impact on Mockoon Cloud',
    desc: 'Google Cloud is currently experiencing a global outage that is impacting all Mockoon Cloud services. We are monitoring the situation and will provide updates as soon as we have more information.<br>Google Cloud status page: <a href="https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW">https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW</a><br>Update (21:00 UTC): The situation is progressively improving and we are seeing services being restored. However, some issues may still occur, especially with the authentication service.<br>Update (21:35 UTC): The situation is now stable and all services are operational. We will continue to monitor the situation closely. We apologize for the inconvenience.',
    dateStart: '2025-06-12T18:10:00Z',
    dateEnd: '2025-06-12T21:35:00Z',
    status: 'resolved'
  },
  {
    title: 'Cloud deployments - Scheduled downtime, maintainance and fix',
    desc: 'All cloud deployments servers and customer instances will be restarted to apply a maintenance release, and upgrade the hardware.',
    dateStart: '2025-05-29T06:20:00Z',
    dateEnd: '2025-05-29T06:35:00Z',
    status: 'resolved'
  },
  {
    title: 'All cloud services - Scheduled downtime, maintainance',
    desc: 'All cloud deployments servers and customer instances will be restarted to apply a maintenance release, and upgrade the hardware. The downtime is expected to last less than an hour. We apologize for the inconvenience.',
    dateStart: '2025-05-17T08:00:00Z',
    dateEnd: '2025-05-17T08:35:00Z',
    status: 'resolved'
  },
  {
    title: 'Cloud web app - Possible disruption',
    desc: 'We are currently transitioning from hosting the web app on https://mockoon.app to https://app.mockoon.com. Some users may experience issues accessing the web app during this transition. No action should be required from your side but if you experience issues, please clear your browser cache and cookies (for the mockoon.com domain).',
    dateStart: '2025-04-23T09:30:00Z',
    dateEnd: '2025-04-23T13:00:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime, v9.2.0 release',
    desc: 'All services will be restarted to apply the v9.2.0 release. The downtime is expected to last less than 15 minutes. We apologize for the inconvenience.',
    dateStart: '2025-03-12T13:05:00Z',
    dateEnd: '2025-03-12T13:20:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime, maintenance',
    desc: 'All services will be restarted for maintenance. The downtime is expected to last less than 5 minutes. We apologize for the inconvenience.',
    dateStart: '2025-01-11T15:30:00Z',
    dateEnd: '2025-01-11T15:35:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime, v9.1.0 release',
    desc: 'All services will be restarted to apply the v9.1.0 release. The downtime is expected to last less than 15 minutes. We apologize for the inconvenience.',
    dateStart: '2024-10-25T17:00:00Z',
    dateEnd: '2024-10-25T17:15:00Z',
    status: 'resolved'
  },
  {
    title: 'All services - Scheduled downtime, v9.0.0 release',
    desc: 'All services will be restarted to apply the v9.0.0 release. The downtime is expected to last less than 5 minutes. We apologize for the inconvenience.',
    dateStart: '2024-10-25T15:08:00Z',
    dateEnd: '2024-10-25T15:11:00Z',
    status: 'resolved'
  },
  {
    title: 'Cloud deployments - Scheduled downtime, security fix',
    desc: 'Cloud deployments servers were restarted to apply a security fix. The downtime is expected to last 5 to 10 minutes. We apologize for the inconvenience.',
    dateStart: '2024-09-17T13:30:00Z',
    dateEnd: '2024-09-17T13:35:00Z',
    status: 'resolved'
  },
  {
    title: 'Cloud deployments - Scheduled downtime v8.4.0 release',
    desc: 'Cloud deployments servers were restarted to apply the v8.4.0 release. The downtime is expected to last 5 to 10 minutes. We apologize for the inconvenience.',
    dateStart: '2024-08-06T14:40:00Z',
    dateEnd: '2024-08-06T15:48:00Z',
    status: 'resolved'
  },
  {
    title: 'Cloud deployments - bugfix release',
    desc: 'Cloud deployments servers were restarted to apply a fix affecting requests containing specific bodies. The issue has been resolved and deployments are back to normal.',
    dateStart: '2024-07-24T14:49:00Z',
    dateEnd: '2024-07-24T14:52:00Z',
    status: 'resolved'
  },
  {
    title: 'Main API - issue with user creation',
    desc: 'An issue prevented new users from being created. The issue has been identified and a fix deployed. Existing users were not affected. We put in place better monitoring to prevent this issue from happening again.',
    dateStart: '2024-04-23T14:00:00Z',
    dateEnd: '2024-04-23T21:00:00Z',
    status: 'resolved'
  }
];

const statusTitles = {
  maintenance: 'Partial maintenance',
  incident: 'Partial outage',
  outage: 'Major outage',
  up: 'All services operational'
};
const Status: FunctionComponent = function () {
  const { data, isFetching } = useQuery<{
    indicator: 'up' | 'maintenance' | 'outage' | 'incident';
    uptime: string;
  }>({
    queryKey: ['servicesStatus'],
    refetchOnMount: false,
    queryFn: async () => {
      return fetch('https://mockoon.hyperping.app/status.json', {}).then(
        (res) => {
          if (res.ok) {
            return res.json();
          }

          throw new Error();
        }
      );
    },
    refetchOnWindowFocus: true
  });

  const plannedMaintenance = incidents.filter(
    (incident) => incident.status === 'planned'
  );
  const incidentsInProgress = incidents.filter(
    (incident) => incident.status === 'inprogress'
  );
  const incidentsResolved = incidents.filter(
    (incident) => incident.status === 'resolved'
  );

  return (
    <Layout footerBanner='newsletter'>
      <Meta
        title='Mockoon services status and uptime'
        description='Live operational status, uptime monitoring, and scheduled maintenance history for Mockoon hosted services and APIs.'
        ogType='article'
      />

      <Hero
        title='Mockoon Cloud <span class="text-primary">status</span>'
        subtitle='Having trouble? Email us at <a href="mailto:support@mockoon.com">support@mockoon.com</a>'
      />

      <div className='container pb-8'>
        <div className='row d-flex flex-column align-items-center '>
          <div className='col-12 col-lg-10 pt-5'>
            <div className='card card-bleed shadow-light-lg mb-6'>
              <div className='card-header'>
                <div className='row align-items-center'>
                  {isFetching && <Spinner />}
                  {!isFetching && (
                    <>
                      <div className='col'>
                        <h4 className='mb-0'>
                          {(data?.indicator === 'maintenance' ||
                            data?.indicator === 'incident') && (
                            <span className='badge badge-rounded-circle text-bg-warning me-2'>
                              <i className='icon-remove'></i>
                            </span>
                          )}
                          {data?.indicator === 'outage' && (
                            <span className='badge badge-rounded-circle text-bg-danger me-2'>
                              <i className='icon-clear'></i>
                            </span>
                          )}
                          {data?.indicator === 'up' && (
                            <span className='badge badge-rounded-circle text-bg-success me-2'>
                              <i className='icon-check'></i>
                            </span>
                          )}{' '}
                          {statusTitles[data?.indicator]}
                        </h4>
                      </div>
                      <div className='col-auto'>
                        <a
                          className='btn btn-xs btn-primary-subtle'
                          href='https://mockoon.hyperping.app/'
                          target='_blank'
                        >
                          More details <i className='icon-open'></i>
                        </a>
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div className='card-body'>
                <div className='row mb-5'>
                  <div className='col'>
                    <h4 className='mb-0'>Average uptime (last 90 days)</h4>
                  </div>
                  <div className='col-auto'>
                    <span className='badge badge-rounded text-bg-secondary-subtle'>
                      <span className='h6 text-uppercase fw-bold'>
                        {data?.uptime}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {plannedMaintenance.length > 0 && (
              <div className='card card-bleed shadow-light-lg mb-6'>
                <div className='card-header'>
                  <h4 className='mb-0'>Planned Maintenance</h4>
                </div>
                <div className='card-body'>
                  <div className='list-group list-group-flush'>
                    {plannedMaintenance.map((incident, incidentIndex) => {
                      return (
                        <div
                          key={`currentincident${incidentIndex}`}
                          className='list-group-item'
                        >
                          <div className='row align-items-center'>
                            <div className='col'>
                              <p className='mb-0 fw-bold'>{incident.title}</p>
                              <small className='text-gray-700'>
                                Starts at{' '}
                                {format(
                                  incident.dateStart,
                                  'yyyy-MM-dd HH:mm OOOO'
                                )}{' '}
                                - Should end at{' '}
                                {format(
                                  incident.dateEnd,
                                  'yyyy-MM-dd HH:mm OOOO'
                                )}
                              </small>
                              <p
                                className='mb-0 mt-2'
                                dangerouslySetInnerHTML={{
                                  __html: incident.desc
                                }}
                              ></p>
                            </div>
                            <div className='col-auto'>
                              <span className='badge badge-lg badge-rounded-circle text-bg-primary-subtle'>
                                <i className='icon-hourglass_empty'></i>
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {incidentsInProgress.length > 0 && (
              <div className='card card-bleed shadow-light-lg mb-6'>
                <div className='card-header'>
                  <h4 className='mb-0'>Current incidents</h4>
                </div>
                <div className='card-body'>
                  <div className='list-group list-group-flush'>
                    {incidentsInProgress.map((incident, incidentIndex) => {
                      return (
                        <div
                          key={`currentincident${incidentIndex}`}
                          className='list-group-item'
                        >
                          <div className='row align-items-center'>
                            <div className='col'>
                              <p className='mb-0 fw-bold'>{incident.title}</p>
                              <small className='text-gray-700'>
                                Started at{' '}
                                {format(
                                  incident.dateStart,
                                  'yyyy-MM-dd HH:mm OOOO'
                                )}
                              </small>
                              <p
                                className='mb-0 mt-2'
                                dangerouslySetInnerHTML={{
                                  __html: incident.desc
                                }}
                              ></p>
                            </div>
                            <div className='col-auto'>
                              <span className='badge badge-lg badge-rounded-circle text-bg-warning'>
                                <i className='icon-refresh'></i>
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {incidentsResolved.length > 0 && (
              <div className='card card-bleed shadow-light-lg'>
                <div className='card-header'>
                  <h4 className='mb-0'>Incidents History</h4>
                </div>
                <div className='card-body'>
                  <div className='list-group list-group-flush'>
                    {incidentsResolved.map((incident, incidentIndex) => {
                      return (
                        <div
                          key={`pastincident${incidentIndex}`}
                          className='list-group-item'
                        >
                          <div className='row align-items-center'>
                            <div className='col'>
                              <p className='mb-0 fw-bold'>{incident.title}</p>

                              <small className='text-gray-700'>
                                {format(
                                  incident.dateStart,
                                  'yyyy-MM-dd HH:mm OOOO'
                                )}{' '}
                                -{' '}
                                {format(
                                  incident.dateEnd,
                                  'yyyy-MM-dd HH:mm OOOO'
                                )}
                              </small>
                              <p
                                className='mb-0 mt-2'
                                dangerouslySetInnerHTML={{
                                  __html: incident.desc
                                }}
                              ></p>
                            </div>
                            <div className='col-auto'>
                              <span className='badge badge-lg badge-rounded-circle text-bg-success'>
                                <i className='icon-check'></i>
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Status;

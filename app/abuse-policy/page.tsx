import type { Metadata } from 'next'
import Script from 'next/script'
import PageHero from '@/components/PageHero'
import { buildMetadata, breadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Abuse Policy — Raidlayer Webhost Private Limited',
  description:
    'Abuse Policy for Raidlayer Webhost Private Limited — prohibited activities, abuse reporting, and enforcement across our hosting, domain, email, and infrastructure services.',
  path: '/abuse-policy',
})

export default function AbusePolicyPage() {
  return (
    <>
      <Script id="schema-breadcrumb-abuse-policy" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Abuse Policy', url: '/abuse-policy' }])) }} />

      <PageHero
        badge="Legal"
        title="Abuse Policy"
      />
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-slate-600 leading-relaxed">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">1. Introduction</h2>
              <p>Raidlayer Webhost Private Limited ("Raidlayer", "we", "us", or "our") provides web hosting, domain-related services, email hosting, cloud infrastructure, server and related Internet services to individuals, businesses and organizations.</p>
              <p className="mt-3">Our services are intended to support legitimate websites, applications, online businesses and other lawful Internet activities.</p>
              <p className="mt-3">We do not permit our infrastructure, networks, servers, domains, email services or other resources to be used for activities that violate applicable law, our Terms of Service, or this Abuse Policy.</p>
              <p className="mt-3">This Abuse Policy explains:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>What activities are prohibited;</li>
                <li>How we handle abuse reports;</li>
                <li>What information should be included in an abuse complaint;</li>
                <li>How we may respond to suspected abuse;</li>
                <li>How customers can respond to an abuse notification; and</li>
                <li>How we cooperate with appropriate authorities and security organizations.</li>
              </ul>
              <p className="mt-3">This policy applies to all services provided by Raidlayer, including shared hosting, reseller hosting, VPS, dedicated servers, cloud infrastructure, email hosting, domain-related services and other infrastructure services, as applicable.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">2. Prohibited Activities</h2>
              <p>Customers must not use Raidlayer services, directly or indirectly, to facilitate, host, distribute, transmit, store or operate content or activities that are unlawful, abusive, fraudulent, malicious or harmful.</p>
              <p className="mt-3">The following activities are prohibited.</p>
              <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">2.1 Malware and Malicious Software</h3>
              <p>The use of Raidlayer infrastructure to distribute, host or operate malicious software is prohibited.</p>
              <p className="mt-3">This includes, but is not limited to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Viruses;</li>
                <li>Worms;</li>
                <li>Trojans;</li>
                <li>Ransomware;</li>
                <li>Spyware;</li>
                <li>Keyloggers;</li>
                <li>Rootkits;</li>
                <li>Remote-access malware;</li>
                <li>Botnet software;</li>
                <li>Malicious scripts;</li>
                <li>Web shells;</li>
                <li>Malware distribution pages;</li>
                <li>Drive-by downloads;</li>
                <li>Malicious browser extensions;</li>
                <li>Malware command-and-control infrastructure; and</li>
                <li>Other software intentionally designed to compromise, damage or gain unauthorized access to systems or devices.</li>
              </ul>
              <p className="mt-3">Compromised customer websites may also be subject to investigation or temporary restriction where necessary to protect our infrastructure or other customers.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">3. Phishing and Credential Theft</h2>
              <p>Phishing is strictly prohibited.</p>
              <p className="mt-3">Customers may not use Raidlayer services to create, host or distribute websites, emails, messages or other content designed to fraudulently obtain:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Passwords;</li>
                <li>Banking credentials;</li>
                <li>Credit or debit card information;</li>
                <li>Cryptocurrency credentials;</li>
                <li>Authentication codes;</li>
                <li>Identity documents;</li>
                <li>Personal information;</li>
                <li>Login credentials; or</li>
                <li>Other confidential information.</li>
              </ul>
              <p className="mt-3">Examples include fraudulent copies of:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Banking websites;</li>
                <li>Payment services;</li>
                <li>Email services;</li>
                <li>Social media platforms;</li>
                <li>Government websites;</li>
                <li>Cryptocurrency services;</li>
                <li>E-commerce websites;</li>
                <li>Financial institutions; or</li>
                <li>Other trusted organizations.</li>
              </ul>
              <p className="mt-3">We may take immediate action against confirmed or high-confidence phishing activity, including suspension or removal of the affected service.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">4. Fraud, Scams and Deceptive Activities</h2>
              <p>Raidlayer services must not be used to conduct, facilitate or promote fraudulent or deceptive activities.</p>
              <p className="mt-3">Examples include:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Investment scams;</li>
                <li>Fake investment platforms;</li>
                <li>Ponzi or pyramid schemes;</li>
                <li>Fake financial services;</li>
                <li>Fake e-commerce stores;</li>
                <li>Advance-fee scams;</li>
                <li>Impersonation scams;</li>
                <li>Fake employment or recruitment schemes;</li>
                <li>Payment fraud;</li>
                <li>Identity theft;</li>
                <li>Fake government services;</li>
                <li>Fraudulent cryptocurrency schemes;</li>
                <li>Fake giveaways or promotions;</li>
                <li>Deceptive subscription services; and</li>
                <li>Other schemes intended to defraud or deceive individuals or organizations.</li>
              </ul>
              <p className="mt-3">Raidlayer may restrict or suspend services where there is credible evidence of fraudulent activity.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">5. Spam and Email Abuse</h2>
              <p>Raidlayer services must not be used for unsolicited or abusive bulk email activity.</p>
              <p className="mt-3">Prohibited activities include:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Sending unsolicited bulk email;</li>
                <li>Email harvesting;</li>
                <li>Purchasing or using illegally obtained email lists;</li>
                <li>Sending malicious email campaigns;</li>
                <li>Phishing emails;</li>
                <li>Spam campaigns;</li>
                <li>Email bombing;</li>
                <li>Dictionary attacks;</li>
                <li>Unauthorized use of third-party SMTP services;</li>
                <li>Forged or misleading email headers;</li>
                <li>Unauthorized use of another person's email address or domain;</li>
                <li>Sending malware through email; and</li>
                <li>Operating infrastructure primarily for abusive email delivery.</li>
              </ul>
              <p className="mt-3">Customers are responsible for ensuring that email sent through their accounts complies with applicable laws, regulations and accepted email practices.</p>
              <p className="mt-3">If an account is compromised and used to send spam, Raidlayer may temporarily restrict outbound email or other services while the compromise is investigated and remediated.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">6. Intellectual Property and Copyright</h2>
              <p>Customers must not knowingly use Raidlayer services to infringe the intellectual property rights of others.</p>
              <p className="mt-3">This may include:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Copyright infringement;</li>
                <li>Unauthorized distribution of copyrighted material;</li>
                <li>Hosting pirated software;</li>
                <li>Unauthorized movie, television or music distribution;</li>
                <li>Unauthorized distribution of books or publications;</li>
                <li>Trademark infringement;</li>
                <li>Unauthorized use of protected brand identities; or</li>
                <li>Other unlawful intellectual property infringement.</li>
              </ul>
              <p className="mt-3">Raidlayer may review properly submitted complaints and take appropriate action where required by applicable law, court order, competent authority or other appropriate legal process.</p>
              <p className="mt-3">Raidlayer does not determine ownership of disputed intellectual property merely because a complaint has been submitted.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">7. Child Sexual Abuse Material and Exploitation</h2>
              <p>Raidlayer has zero tolerance for child sexual abuse material ("CSAM") or content involving the sexual exploitation of minors.</p>
              <p className="mt-3">It is strictly prohibited to use Raidlayer services to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Host;</li>
                <li>Store;</li>
                <li>Upload;</li>
                <li>Download;</li>
                <li>Distribute;</li>
                <li>Promote;</li>
                <li>Link to;</li>
                <li>Facilitate access to; or</li>
                <li>Otherwise make available</li>
              </ul>
              <p className="mt-3">CSAM or material involving the sexual exploitation of children.</p>
              <p className="mt-3">Where such material is identified or credibly reported, Raidlayer may immediately restrict the relevant service and may preserve relevant information and cooperate with appropriate law-enforcement or authorized organizations as required by law.</p>
              <p className="mt-3">Raidlayer will not provide advance notice where doing so could interfere with an investigation, evidence preservation, legal requirement or protection of individuals.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">8. Terrorism, Extremism and Violent Criminal Activity</h2>
              <p>Raidlayer services must not be used to facilitate unlawful terrorism, violent criminal activity or other activities prohibited under applicable law.</p>
              <p className="mt-3">This includes, where unlawful:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Terrorist activity;</li>
                <li>Recruitment for terrorist organizations;</li>
                <li>Operational coordination of violent criminal activity;</li>
                <li>Distribution of materials intended to facilitate violent criminal acts;</li>
                <li>Threats of violence;</li>
                <li>Instructions intended to facilitate serious criminal activity; and</li>
                <li>Other unlawful activities involving terrorism or serious violence.</li>
              </ul>
              <p className="mt-3">Raidlayer may cooperate with appropriate authorities where legally required.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">9. Hacking, Unauthorized Access and Cyber Attacks</h2>
              <p>Customers must not use Raidlayer infrastructure to obtain unauthorized access to systems, networks, accounts or data.</p>
              <p className="mt-3">Prohibited activities include:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Unauthorized penetration testing;</li>
                <li>Port scanning against systems without authorization;</li>
                <li>Brute-force attacks;</li>
                <li>Credential stuffing;</li>
                <li>Exploiting vulnerabilities without authorization;</li>
                <li>Unauthorized vulnerability scanning;</li>
                <li>Denial-of-service attacks;</li>
                <li>Distributed denial-of-service attacks;</li>
                <li>Botnet operation;</li>
                <li>Network attacks;</li>
                <li>Account takeover;</li>
                <li>Website defacement;</li>
                <li>Data theft;</li>
                <li>Unauthorized database access;</li>
                <li>Exploitation of third-party systems;</li>
                <li>Command-and-control infrastructure; and</li>
                <li>Deliberate attempts to disrupt third-party services.</li>
              </ul>
              <p className="mt-3">Security research and penetration testing may be permitted where the customer has appropriate authorization from the owner of the systems being tested and the activity does not adversely affect Raidlayer infrastructure or other customers.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">10. Denial-of-Service and Resource Abuse</h2>
              <p>Customers must not intentionally use Raidlayer infrastructure to disrupt the availability or performance of another system, network or service.</p>
              <p className="mt-3">This includes:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>DoS attacks;</li>
                <li>DDoS attacks;</li>
                <li>Traffic flooding;</li>
                <li>Network amplification attacks;</li>
                <li>Excessive automated requests;</li>
                <li>Resource exhaustion;</li>
                <li>Deliberate service degradation; and</li>
                <li>Similar activities.</li>
              </ul>
              <p className="mt-3">Customers are also responsible for ensuring that legitimate applications hosted on their accounts do not cause unreasonable or sustained resource consumption that negatively affects other customers or the shared hosting environment.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">11. Cryptocurrency Mining and Resource-Intensive Activities</h2>
              <p>Cryptocurrency mining, blockchain-related computation or other activities that consume substantial server resources may be restricted or prohibited depending on the service plan and infrastructure involved.</p>
              <p className="mt-3">Customers must not operate resource-intensive workloads that:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Violate their service agreement;</li>
                <li>Circumvent resource limits;</li>
                <li>Affect other customers;</li>
                <li>Cause service instability; or</li>
                <li>Create security or operational risks.</li>
              </ul>
              <p className="mt-3">Customers requiring substantial computational resources should contact Raidlayer before deploying such workloads.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">12. Proxy, Botnet and Anonymization Abuse</h2>
              <p>Raidlayer services must not be used to operate infrastructure primarily intended to facilitate abuse or conceal malicious activity.</p>
              <p className="mt-3">Examples include:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Malicious proxy networks;</li>
                <li>Open proxies;</li>
                <li>Botnet infrastructure;</li>
                <li>Malware command-and-control servers;</li>
                <li>Abuse-focused VPN/proxy services;</li>
                <li>Automated attack infrastructure; and</li>
                <li>Services primarily designed to evade security controls for unlawful purposes.</li>
              </ul>
              <p className="mt-3">Legitimate proxy, VPN, security and privacy applications may be permitted subject to applicable law, the customer's service plan and Raidlayer's security requirements.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">13. Web Scraping and Automated Requests</h2>
              <p>Automated access to third-party websites must be conducted responsibly and lawfully.</p>
              <p className="mt-3">Customers must not use Raidlayer infrastructure for:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Aggressive scraping;</li>
                <li>Circumventing access controls;</li>
                <li>Bypassing authentication;</li>
                <li>Circumventing technical restrictions;</li>
                <li>CAPTCHA bypass;</li>
                <li>Credential harvesting;</li>
                <li>Excessive automated requests;</li>
                <li>Scraping intended to disrupt a service; or</li>
                <li>Any automated activity that violates applicable law or the target website's technical restrictions.</li>
              </ul>
              <p className="mt-3">Legitimate data collection, search indexing and API-based applications may be permitted.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">14. Content That Violates Applicable Law</h2>
              <p>Customers are responsible for ensuring that their hosted content and activities comply with applicable laws and regulations.</p>
              <p className="mt-3">Raidlayer may restrict, suspend or terminate services where required by:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Applicable law;</li>
                <li>A valid court order;</li>
                <li>A lawful government direction;</li>
                <li>A competent regulatory authority;</li>
                <li>Law-enforcement requirements; or</li>
                <li>Other legally binding requirements.</li>
              </ul>
              <p className="mt-3">Where legally permitted and reasonably practical, Raidlayer may notify the affected customer of such action.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">15. Compromised Accounts and Websites</h2>
              <p>Customers are responsible for securing their hosting accounts, websites, applications, email accounts and credentials.</p>
              <p className="mt-3">If a customer's account is compromised, it may be used by attackers for:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Phishing;</li>
                <li>Malware distribution;</li>
                <li>Spam;</li>
                <li>Brute-force attacks;</li>
                <li>Cryptocurrency mining;</li>
                <li>Website defacement;</li>
                <li>Redirects;</li>
                <li>Malicious scripts; or</li>
                <li>Other abusive activities.</li>
              </ul>
              <p className="mt-3">If Raidlayer detects such activity, we may temporarily restrict affected services to protect our infrastructure and other customers.</p>
              <p className="mt-3">The customer may be required to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Change compromised passwords;</li>
                <li>Remove malicious files;</li>
                <li>Update vulnerable software;</li>
                <li>Remove unauthorized users;</li>
                <li>Secure CMS installations;</li>
                <li>Update plugins and extensions;</li>
                <li>Review account access;</li>
                <li>Scan the website or server;</li>
                <li>Confirm remediation; and</li>
                <li>Take reasonable steps to prevent recurrence.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">16. Customer Responsibility</h2>
              <p>Customers are responsible for activity conducted through their accounts and services, including activity performed by:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Employees;</li>
                <li>Contractors;</li>
                <li>Developers;</li>
                <li>Administrators;</li>
                <li>Resellers;</li>
                <li>Website users;</li>
                <li>Applications;</li>
                <li>API integrations; and</li>
                <li>Other persons or systems that have access to the customer's services.</li>
              </ul>
              <p className="mt-3">Customers must maintain reasonable security practices, including:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Strong passwords;</li>
                <li>Multi-factor authentication where available;</li>
                <li>Updated applications;</li>
                <li>Updated plugins and frameworks;</li>
                <li>Secure administrative access;</li>
                <li>Proper user permissions;</li>
                <li>Malware monitoring where appropriate; and</li>
                <li>Prompt remediation of security vulnerabilities.</li>
              </ul>
              <p className="mt-3">Customers should immediately notify Raidlayer if they believe their account or infrastructure has been compromised.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">17. Abuse Reporting</h2>
              <p>Anyone may report suspected abuse involving Raidlayer infrastructure.</p>
              <p className="mt-3">Abuse reports should be sent to:</p>
              <p className="mt-3"><strong>Abuse Email:</strong> <a href="mailto:live@raidlayer.com" className="text-blue-600 hover:underline">live@raidlayer.com</a></p>
              <p className="mt-3">For general customer support matters, please use our normal support channels rather than the abuse-reporting channel.</p>
              <p className="mt-3">A good abuse report should contain as much of the following information as reasonably available:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Domain name;</li>
                <li>URL;</li>
                <li>IP address;</li>
                <li>Date and time of the incident;</li>
                <li>Time zone;</li>
                <li>Description of the suspected abuse;</li>
                <li>Relevant screenshots;</li>
                <li>Relevant email headers;</li>
                <li>Malware or phishing indicators;</li>
                <li>Evidence supporting the complaint;</li>
                <li>Source of the report;</li>
                <li>Contact information for follow-up; and</li>
                <li>Any relevant law-enforcement or legal reference number.</li>
              </ul>
              <p className="mt-3">Reports should contain sufficient information for Raidlayer to identify and investigate the alleged abuse.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">18. Phishing and Malware Reports</h2>
              <p>For phishing or malware reports, please provide:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Exact URL;</li>
                <li>Domain name;</li>
                <li>IP address, if known;</li>
                <li>Description of the malicious activity;</li>
                <li>Screenshot, if available;</li>
                <li>Date/time observed;</li>
                <li>Redirect URL, if applicable;</li>
                <li>Email headers, if the activity originated from email; and</li>
                <li>Any relevant technical indicators.</li>
              </ul>
              <p className="mt-3">Reports containing specific technical evidence generally allow us to investigate more quickly.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">19. Copyright Complaints</h2>
              <p>Copyright complaints should clearly identify:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>The copyrighted work allegedly infringed;</li>
                <li>The URL or location of the allegedly infringing material;</li>
                <li>The complainant's relationship to the copyrighted work;</li>
                <li>Why the complainant believes the use is unauthorized;</li>
                <li>Contact information for the complainant;</li>
                <li>Any relevant registration or ownership information, where available; and</li>
                <li>A statement that the information provided is accurate to the best of the complainant's knowledge.</li>
              </ul>
              <p className="mt-3">Raidlayer may request additional information where necessary to evaluate the complaint.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">20. Trademark Complaints</h2>
              <p>Trademark complaints should include:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>The trademark or brand being protected;</li>
                <li>Evidence of ownership or authorization;</li>
                <li>The affected domain or URL;</li>
                <li>Description of the alleged infringement;</li>
                <li>Explanation of why the use is misleading or unauthorized; and</li>
                <li>Contact information for the complainant.</li>
              </ul>
              <p className="mt-3">Raidlayer may request additional documentation before taking action.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">21. How Raidlayer Handles Abuse Reports</h2>
              <p>Upon receiving an abuse report, Raidlayer may:</p>
              <ol className="list-decimal pl-6 mt-3 space-y-2">
                <li>Review the report;</li>
                <li>Verify whether the reported infrastructure belongs to Raidlayer;</li>
                <li>Assess the evidence;</li>
                <li>Investigate relevant service activity;</li>
                <li>Contact the customer;</li>
                <li>Request clarification or remediation;</li>
                <li>Temporarily restrict affected services;</li>
                <li>Suspend or terminate services;</li>
                <li>Preserve relevant information where appropriate or legally required;</li>
                <li>Notify relevant security organizations or authorities where appropriate; and/or</li>
                <li>Take any other action reasonably necessary to protect our infrastructure, customers or the public.</li>
              </ol>
              <p className="mt-3">Not every complaint will result in suspension or termination.</p>
              <p className="mt-3">Raidlayer may consider the nature and severity of the alleged abuse, the quality of evidence, the risk to other parties, the customer's history, the customer's response, applicable law and the customer's ability to remediate the issue.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">22. Immediate Suspension</h2>
              <p>Raidlayer may suspend or restrict a service without prior notice when we reasonably believe that immediate action is necessary to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Protect our network;</li>
                <li>Protect other customers;</li>
                <li>Stop an active cyber attack;</li>
                <li>Stop phishing;</li>
                <li>Stop malware distribution;</li>
                <li>Stop spam or email abuse;</li>
                <li>Prevent unauthorized access;</li>
                <li>Prevent fraud;</li>
                <li>Address serious security threats;</li>
                <li>Comply with legal requirements; or</li>
                <li>Prevent significant harm.</li>
              </ul>
              <p className="mt-3">Where appropriate and legally permitted, we may provide the customer with information regarding the reason for the restriction and the steps required for restoration.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">23. Suspension for Remediation</h2>
              <p>Where an abuse incident is potentially remediable, Raidlayer may allow the customer to correct the problem before restoring full service.</p>
              <p className="mt-3">Examples may include:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Removing malware;</li>
                <li>Cleaning infected files;</li>
                <li>Updating vulnerable software;</li>
                <li>Resetting passwords;</li>
                <li>Removing malicious users;</li>
                <li>Fixing an insecure application;</li>
                <li>Stopping spam;</li>
                <li>Securing SMTP credentials; or</li>
                <li>Removing prohibited content.</li>
              </ul>
              <p className="mt-3">Restoration is not guaranteed and may depend on the nature and severity of the incident.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">24. Repeat Abuse</h2>
              <p>Customers who repeatedly violate this Abuse Policy may face stronger enforcement measures.</p>
              <p className="mt-3">Depending on the circumstances, Raidlayer may:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Issue a warning;</li>
                <li>Restrict a specific service;</li>
                <li>Suspend an account;</li>
                <li>Suspend network access;</li>
                <li>Disable email sending;</li>
                <li>Require additional security controls;</li>
                <li>Terminate the service;</li>
                <li>Refuse future services; or</li>
                <li>Take other appropriate action.</li>
              </ul>
              <p className="mt-3">Repeated abuse may result in termination even where individual incidents might otherwise have been remediated.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">25. False, Malicious or Abusive Reports</h2>
              <p>Abuse reporting mechanisms must not be used to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Harass customers;</li>
                <li>Make knowingly false allegations;</li>
                <li>Extort customers;</li>
                <li>Attempt to obtain confidential customer information;</li>
                <li>Conduct competitive attacks;</li>
                <li>Submit fraudulent legal claims; or</li>
                <li>Otherwise misuse the abuse-reporting process.</li>
              </ul>
              <p className="mt-3">Raidlayer may disregard unsupported, abusive or clearly fraudulent reports.</p>
              <p className="mt-3">Where appropriate, we may request additional evidence before taking action.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">26. Customer Response to an Abuse Notice</h2>
              <p>If a customer receives an abuse notification from Raidlayer, the customer should respond promptly.</p>
              <p className="mt-3">The response should explain:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Whether the reported activity occurred;</li>
                <li>What caused the incident;</li>
                <li>What action has been taken;</li>
                <li>What content or files were removed;</li>
                <li>What security measures were implemented; and</li>
                <li>Whether further assistance is required.</li>
              </ul>
              <p className="mt-3">Customers should not simply delete evidence without first understanding the nature of the incident, particularly where the incident may involve unauthorized access or criminal activity.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">27. Evidence Preservation</h2>
              <p>In certain circumstances, Raidlayer may preserve relevant technical information associated with an abuse or security incident.</p>
              <p className="mt-3">Such information may include, where available and legally permitted:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>IP addresses;</li>
                <li>Connection information;</li>
                <li>Account information;</li>
                <li>Server logs;</li>
                <li>Authentication information;</li>
                <li>Email-related information;</li>
                <li>Domain information;</li>
                <li>Security-event information; and</li>
                <li>Other information relevant to investigating the incident.</li>
              </ul>
              <p className="mt-3">Information may be retained or disclosed where required by applicable law, valid legal process, government direction or competent authority.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">28. Cooperation With Law Enforcement and Authorities</h2>
              <p>Raidlayer may cooperate with:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Law-enforcement agencies;</li>
                <li>Courts;</li>
                <li>Government authorities;</li>
                <li>Cybersecurity organizations;</li>
                <li>CERT-In;</li>
                <li>Domain registries and registrars;</li>
                <li>Network operators; and</li>
                <li>Other competent organizations</li>
              </ul>
              <p className="mt-3">where required or permitted by applicable law.</p>
              <p className="mt-3">Raidlayer may provide information in response to valid legal process or lawful requests.</p>
              <p className="mt-3">Where legally permitted, we may notify customers about requests involving their information. However, we may not provide notice where prohibited by law or where doing so could interfere with an investigation, security response or legal process.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">29. Cybersecurity Incident Reporting</h2>
              <p>Raidlayer maintains security and incident-response processes designed to identify, investigate and respond to cybersecurity incidents.</p>
              <p className="mt-3">Where applicable, Raidlayer will comply with directions and requirements issued by the Indian Computer Emergency Response Team (CERT-In) and other competent authorities.</p>
              <p className="mt-3">Applicable CERT-In directions include requirements concerning cybersecurity incident reporting, maintaining ICT logs and, for specified categories of providers, maintaining customer/subscriber information.</p>
              <p className="mt-3">Raidlayer may therefore retain and disclose information where required by applicable law or a lawful direction.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">30. Privacy and Confidentiality</h2>
              <p>Raidlayer understands that abuse investigations may involve sensitive information.</p>
              <p className="mt-3">We will handle customer and incident information in accordance with our Privacy Policy and applicable law.</p>
              <p className="mt-3">We do not disclose customer information merely because someone submits an abuse complaint.</p>
              <p className="mt-3">Information may be disclosed where:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Required by law;</li>
                <li>Required by a valid court order;</li>
                <li>Required by a competent government or law-enforcement authority;</li>
                <li>Necessary to investigate or prevent serious security incidents;</li>
                <li>Necessary to protect Raidlayer, our customers or third parties; or</li>
                <li>Otherwise permitted under applicable law.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">31. No General Monitoring Obligation</h2>
              <p>Raidlayer does not undertake to proactively review all content, files, communications or activities hosted through its infrastructure.</p>
              <p className="mt-3">Because of the scale and nature of Internet hosting, it is not technically or practically possible for us to manually review all customer content.</p>
              <p className="mt-3">However, we may use reasonable technical, automated or manual measures to detect security threats, malware, spam, network abuse and other activities that may threaten our infrastructure or customers.</p>
              <p className="mt-3">Detection of suspicious activity does not necessarily mean that the customer intentionally participated in the activity.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">32. Third-Party Services and Customer Applications</h2>
              <p>Raidlayer provides infrastructure and hosting services. Customers are generally responsible for the applications, websites, databases and content they deploy.</p>
              <p className="mt-3">Raidlayer is not responsible for determining whether a customer's application complies with every law applicable to that customer's business.</p>
              <p className="mt-3">Customers must ensure that their applications and content comply with:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Applicable laws;</li>
                <li>Intellectual property requirements;</li>
                <li>Privacy requirements;</li>
                <li>Consumer-protection requirements;</li>
                <li>Industry-specific regulations; and</li>
                <li>The terms of third-party services they use.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">33. Abuse Involving Third-Party Services</h2>
              <p>If a customer uses a third-party service, API, CDN, payment provider, email provider, cloud service or other external service, the customer remains responsible for complying with that provider's applicable policies.</p>
              <p className="mt-3">Raidlayer may cooperate with third-party providers in investigating abuse originating from infrastructure hosted on our network.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">34. Domain Name Abuse</h2>
              <p>Where a domain associated with Raidlayer services is involved in phishing, malware, fraud or another serious abuse incident, Raidlayer may take appropriate action within the scope of its authority.</p>
              <p className="mt-3">Depending on the circumstances, this may include:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Contacting the customer;</li>
                <li>Restricting hosting services;</li>
                <li>Suspending associated services;</li>
                <li>Notifying the relevant registrar or registry;</li>
                <li>Preserving relevant information; or</li>
                <li>Cooperating with appropriate authorities.</li>
              </ul>
              <p className="mt-3">Domain-related disputes may also be subject to the policies and procedures of the applicable registrar, registry or dispute-resolution authority.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">35. Abuse Outside Raidlayer's Network</h2>
              <p>If an abuse report concerns infrastructure that is not operated or controlled by Raidlayer, we may be unable to take direct action.</p>
              <p className="mt-3">Where possible, we may identify or direct the reporter to the appropriate network operator, hosting provider, registrar or service provider.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">36. Emergency Security Issues</h2>
              <p>For active threats involving significant security risks, such as:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Active phishing campaigns;</li>
                <li>Malware distribution;</li>
                <li>Active attacks against third parties;</li>
                <li>Major data compromise;</li>
                <li>Active credential theft;</li>
                <li>Severe network attacks; or</li>
                <li>Other immediate threats,</li>
              </ul>
              <p className="mt-3">please clearly mark the report as <strong>URGENT</strong> and provide the relevant technical evidence.</p>
              <p className="mt-3">Raidlayer will prioritize credible reports involving active threats.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">37. Responsible Disclosure</h2>
              <p>Security researchers are encouraged to report vulnerabilities affecting Raidlayer services responsibly.</p>
              <p className="mt-3">A responsible security report should include:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>A description of the vulnerability;</li>
                <li>Affected service or URL;</li>
                <li>Steps required to reproduce the issue;</li>
                <li>Proof of concept where appropriate;</li>
                <li>Potential impact; and</li>
                <li>Researcher contact information.</li>
              </ul>
              <p className="mt-3">Security testing must not:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Access customer data;</li>
                <li>Modify or destroy data;</li>
                <li>Disrupt services;</li>
                <li>Conduct denial-of-service testing;</li>
                <li>Perform destructive testing; or</li>
                <li>Access systems beyond what is reasonably necessary to demonstrate the vulnerability.</li>
              </ul>
              <p className="mt-3">Researchers should stop testing once sufficient evidence has been obtained and should promptly report the issue to Raidlayer.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">38. Abuse Contact</h2>
              <p>For abuse-related reports, please contact:</p>
              <p className="mt-3"><strong>Raidlayer Webhost Private Limited</strong><br />B-3 Goyel Tower, University Road<br />Ahmedabad, Gujarat, India</p>
              <p className="mt-3"><strong>Abuse Email:</strong> <a href="mailto:live@raidlayer.com" className="text-blue-600 hover:underline">live@raidlayer.com</a></p>
              <p className="mt-3"><strong>Website:</strong> Raidlayer</p>
              <p className="mt-3">Please include enough technical information for us to identify and investigate the reported activity.</p>
              <p className="mt-3">For general customer support, billing or service-related matters, please use our normal customer support channels.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">39. Abuse Report Format</h2>
              <p>For faster processing, reporters may use the following format:</p>
              <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-5 space-y-2">
                <p><strong>Subject:</strong> Abuse Report – [Domain/IP]</p>
                <p><strong>Type of Abuse:</strong> [Phishing / Malware / Spam / Copyright / Fraud / Hacking / Other]</p>
                <p><strong>Domain / IP Address:</strong> [Domain or IP]</p>
                <p><strong>URL:</strong> [Exact URL, if applicable]</p>
                <p><strong>Date and Time Observed:</strong> [Date, time and time zone]</p>
                <p><strong>Description:</strong> [Detailed description of the suspected abuse]</p>
                <p><strong>Evidence:</strong> [Screenshots, headers, logs, indicators, etc.]</p>
                <p><strong>Requested Action:</strong> [What action you believe is appropriate]</p>
                <p><strong>Reporter Name:</strong> [Name]</p>
                <p><strong>Organization:</strong> [Organization, if applicable]</p>
                <p><strong>Email:</strong> [Email]</p>
                <p><strong>Phone:</strong> [Optional]</p>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">40. Policy Enforcement</h2>
              <p>Raidlayer reserves the right to determine the appropriate response to reported or detected abuse based on:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>The nature of the activity;</li>
                <li>Available evidence;</li>
                <li>Severity and potential impact;</li>
                <li>Applicable law;</li>
                <li>Security considerations;</li>
                <li>Customer cooperation;</li>
                <li>Previous violations;</li>
                <li>Risk to other customers;</li>
                <li>Risk to Raidlayer infrastructure; and</li>
                <li>Other relevant circumstances.</li>
              </ul>
              <p className="mt-3">Possible actions include investigation, warning, content restriction, service restriction, temporary suspension, permanent termination, preservation of information, notification of relevant organizations or authorities, and other measures permitted by law and our agreements.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">41. Changes to This Abuse Policy</h2>
              <p>Raidlayer may update this Abuse Policy from time to time to reflect:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Changes in applicable law;</li>
                <li>Regulatory requirements;</li>
                <li>Security practices;</li>
                <li>Changes to our services;</li>
                <li>Industry standards; or</li>
                <li>Changes in the threat landscape.</li>
              </ul>
              <p className="mt-3">The latest version will be published on this page.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">42. Relationship With Other Policies</h2>
              <p>This Abuse Policy should be read together with Raidlayer's:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Terms of Service;</li>
                <li>Acceptable Use Policy, where applicable;</li>
                <li>Privacy Policy;</li>
                <li>Domain Registration Terms;</li>
                <li>Service-specific terms; and</li>
                <li>Other policies published by Raidlayer.</li>
              </ul>
              <p className="mt-3">If there is a conflict between this Abuse Policy and applicable law, the applicable law will prevail to the extent of the conflict.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">43. Important Disclaimer</h2>
              <p>This Abuse Policy describes Raidlayer's operational approach to handling abuse and security-related matters. It does not constitute legal advice and does not create rights or obligations beyond those established by applicable law and the relevant customer agreement.</p>
              <p className="mt-3">Raidlayer reserves all rights available to it under applicable law and its contractual agreements with customers.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Contact</h2>
              <p><strong>Raidlayer Webhost Private Limited</strong><br />Ahmedabad, Gujarat, India</p>
              <p className="mt-3"><strong>Abuse:</strong> <a href="mailto:live@raidlayer.com" className="text-blue-600 hover:underline">live@raidlayer.com</a></p>
              <p className="mt-1"><strong>General Support:</strong> <a href="mailto:live@raidlayer.com" className="text-blue-600 hover:underline">live@raidlayer.com</a></p>
              <p className="mt-1"><strong>Website:</strong> raidlayer.com</p>
              {/* <p className="mt-3"><strong>Effective Date:</strong> 11 August 2026</p> */}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

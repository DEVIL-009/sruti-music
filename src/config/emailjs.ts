export const emailJs = {
  serviceId: 'service_t2chb2a',
  templateId: 'template_7l5yorn',
  publicKey: 'D3HJLTYaG-DRN6-0O',
};

export const isEmailJsConfigured = Boolean(
  emailJs.serviceId.trim() && emailJs.templateId.trim() && emailJs.publicKey.trim(),
);

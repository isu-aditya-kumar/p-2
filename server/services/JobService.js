export const transformJobResponse = async (job, user) => {
  const plainJob = job.toObject ? job.toObject() : job;

  plainJob.isApplied = false;
  plainJob.myOffer = null;

  if (user) {
    const appliedOffer = job.offers.filter(
      (offer) => offer.applicant._id.toString() === user._id.toString()
    )[0];

    plainJob.isApplied = !!appliedOffer;
    if (appliedOffer) {
      plainJob.myOffer = {
        note: appliedOffer.note,
        jobType: appliedOffer.jobType,
        salary: appliedOffer.salary,
      };
    }
  }

  return plainJob;
};

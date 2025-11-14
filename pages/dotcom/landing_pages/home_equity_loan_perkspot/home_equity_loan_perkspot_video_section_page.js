/**
* @author rmengarda
* @date 05-22-2025
*/

const contentful = require('../../../../utils/contentful.js')
const LandingPageVideoSection = require('../../shared_components/shared_landing_page_video_section_page.js')

class HomeEquityLoanPerkspotVideoSection extends LandingPageVideoSection {
    async getVideoEyebrowContent() { return await contentful.getEntryText('6Q0i4UjbJquFfFFN239Ooh') }
    async getVideoSubtitleContent() { return await contentful.getEntryText('5zRlFt96GCBUenf7Zuv8v7') }
    async getVideoTitleContent() { return await contentful.getEntryText('M1NjRDqoiLASQDrfQgpyL') }
    async getVideoDisclaimerContent() { return await contentful.getEntryText('7B5UNqJLXhyq1qfHMKGwRG') }
    async getVideoStatsGrid() { return await contentful.getEntryText('4HEzRvf8fW8NpqQtYsk8qJ') }
}

module.exports = HomeEquityLoanPerkspotVideoSection
-- AddForeignKey
ALTER TABLE "StateAccess" ADD CONSTRAINT "StateAccess_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
